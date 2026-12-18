//
//  worse_query.m
//  OGIOS — EscapeCore v2
//
//  worse_query by Taj C (forcequitOS) — https://github.com/forcequitOS/worse_query
//  GPL-3.0-or-later. Rewritten here with a crash-safe token cache swap:
//  Library/Caches in the App Group is moved aside (never deleted), symlinked to
//  the target, queried, then restored even if the query throws.
//

#import "worse_query.h"

#import <Foundation/Foundation.h>
#import <dlfcn.h>
#import <errno.h>
#import <fcntl.h>
#import <stdio.h>
#import <stdlib.h>
#import <string.h>
#import <sys/file.h>
#import <sys/stat.h>
#import <sys/syslimits.h>
#import <unistd.h>
#import <xpc/xpc.h>

typedef void *(*OGQueryCreate)(void);
typedef void (*OGQuerySetClass)(void *, uint64_t);
typedef void (*OGQuerySetGroupIDs)(void *, xpc_object_t);
typedef void (*OGQuerySetFlags)(void *, uint64_t);
typedef void (*OGQuerySetPart)(void *, uint64_t);
typedef void *(*OGQuerySingleResult)(void *);
typedef void (*OGQueryFree)(void *);
typedef char *(*OGCopySandboxToken)(void *);
typedef int64_t (*OGConsumeExtension)(const char *);
typedef int (*OGReleaseExtension)(int64_t);

static const char *kOGSavedCachesName = "Caches.og-wq-saved";
static const char *kOGLockName = ".og-wq.lock";

static void OGSetError(NSString *_Nullable *_Nullable error, NSString *message) {
    if (error) {
        *error = message;
    }
}

static NSString *OGErrnoText(int code) {
    return [NSString stringWithFormat:@"%s (errno %d)", strerror(code), code];
}

static NSString *_Nullable OGGroupRoot(NSString *_Nullable group) {
    if (group.length == 0) {
        return nil;
    }
    NSURL *root = [[NSFileManager defaultManager]
        containerURLForSecurityApplicationGroupIdentifier:group];
    return root.path;
}

static BOOL OGExists(const char *path, struct stat *out, BOOL *isLink) {
    struct stat st;
    if (lstat(path, &st) != 0) {
        return NO;
    }
    if (out) {
        *out = st;
    }
    if (isLink) {
        *isLink = S_ISLNK(st.st_mode);
    }
    return YES;
}

// Moves Library/Caches aside and points it at target.
static BOOL OGSwapBegin(NSString *library, NSString *target, NSString *_Nullable *_Nullable error) {
    char caches[PATH_MAX];
    char saved[PATH_MAX];
    snprintf(caches, sizeof(caches), "%s/Caches", library.fileSystemRepresentation);
    snprintf(saved, sizeof(saved), "%s/%s", library.fileSystemRepresentation, kOGSavedCachesName);

    struct stat st;
    BOOL isLink = NO;
    if (OGExists(caches, &st, &isLink)) {
        if (isLink) {
            if (unlink(caches) != 0) {
                OGSetError(error, [@"cannot unlink stale Caches link: "
                    stringByAppendingString:OGErrnoText(errno)]);
                return NO;
            }
        } else if (S_ISDIR(st.st_mode)) {
            struct stat savedSt;
            if (OGExists(saved, &savedSt, NULL)) {
                OGSetError(error, @"Caches.og-wq-saved already present");
                return NO;
            }
            if (rename(caches, saved) != 0) {
                OGSetError(error, [@"cannot move Caches aside: "
                    stringByAppendingString:OGErrnoText(errno)]);
                return NO;
            }
        } else if (unlink(caches) != 0) {
            OGSetError(error, [@"cannot unlink Caches: "
                stringByAppendingString:OGErrnoText(errno)]);
            return NO;
        }
    }

    if (symlink(target.fileSystemRepresentation, caches) != 0) {
        OGSetError(error, [@"cannot symlink Caches: "
            stringByAppendingString:OGErrnoText(errno)]);
        struct stat savedSt;
        if (OGExists(saved, &savedSt, NULL)) {
            rename(saved, caches);
        }
        return NO;
    }
    return YES;
}

// Restores the real Caches folder. Always called, whatever the query did.
static void OGSwapEnd(NSString *library) {
    char caches[PATH_MAX];
    char saved[PATH_MAX];
    snprintf(caches, sizeof(caches), "%s/Caches", library.fileSystemRepresentation);
    snprintf(saved, sizeof(saved), "%s/%s", library.fileSystemRepresentation, kOGSavedCachesName);

    struct stat st;
    BOOL isLink = NO;
    if (OGExists(caches, &st, &isLink) && isLink) {
        unlink(caches);
    }
    if (OGExists(saved, &st, NULL)) {
        if (rename(saved, caches) != 0) {
            NSLog(@"[ogios] worse_query: could not restore Caches (%@)", OGErrnoText(errno));
        }
    }
}

BOOL og_wq_recover(NSString *_Nullable group) {
    NSString *root = OGGroupRoot(group);
    if (!root) {
        return NO;
    }
    NSString *library = [root stringByAppendingPathComponent:@"Library"];
    OGSwapEnd(library);
    unlink([[library stringByAppendingPathComponent:@(kOGLockName)] fileSystemRepresentation]);

    char caches[PATH_MAX];
    snprintf(caches, sizeof(caches), "%s/Caches", library.fileSystemRepresentation);
    struct stat st;
    return OGExists(caches, &st, NULL);
}

NSString *og_wq_cache_state(NSString *_Nullable group) {
    NSString *root = OGGroupRoot(group);
    if (!root) {
        return @"no app group";
    }
    NSString *library = [root stringByAppendingPathComponent:@"Library"];
    char caches[PATH_MAX];
    char saved[PATH_MAX];
    snprintf(caches, sizeof(caches), "%s/Caches", library.fileSystemRepresentation);
    snprintf(saved, sizeof(saved), "%s/%s", library.fileSystemRepresentation, kOGSavedCachesName);

    struct stat st;
    BOOL isLink = NO;
    NSString *cachesState = @"missing";
    if (OGExists(caches, &st, &isLink)) {
        if (isLink) {
            char link[PATH_MAX];
            ssize_t n = readlink(caches, link, sizeof(link) - 1);
            link[n > 0 ? n : 0] = 0;
            cachesState = [NSString stringWithFormat:@"link to %s", link];
        } else {
            cachesState = S_ISDIR(st.st_mode) ? @"folder" : @"not a folder";
        }
    }
    BOOL savedExists = OGExists(saved, &st, NULL);
    return [NSString stringWithFormat:@"Caches %@, saved copy %@",
            cachesState, savedExists ? @"present" : @"none"];
}

NSString *og_wq_error_text(int64_t code) {
    switch ((OGWorseQueryError)code) {
        case OGWorseQueryOK:             return @"ok";
        case OGWorseQueryInvalidPath:    return @"invalid path";
        case OGWorseQueryNoAppGroup:     return @"no App Group entitlement";
        case OGWorseQueryMissingSymbols: return @"containermanager symbols missing";
        case OGWorseQueryCacheBusy:      return @"token cache busy or unusable";
        case OGWorseQuerySwapFailed:     return @"Caches swap failed";
        case OGWorseQueryQueryRejected:  return @"query rejected by containermanagerd";
        case OGWorseQueryNoToken:        return @"no sandbox token issued";
        case OGWorseQueryTokenRefused:   return @"sandbox_extension_consume refused";
    }
    return [NSString stringWithFormat:@"unknown (%lld)", (long long)code];
}

BOOL og_wq_os_supported(void) {
    NSOperatingSystemVersion v = NSProcessInfo.processInfo.operatingSystemVersion;
    if (v.majorVersion == 26) {
        return YES;
    }
    if (v.majorVersion == 27) {
        return v.minorVersion <= 2;
    }
    return NO;
}

static int64_t OGQueryToken(NSString *group,
                            BOOL altFlags,
                            void *queryCreate,
                            void *querySetClass,
                            void *querySetGroupIDs,
                            void *querySetFlags,
                            void *querySetPart,
                            void *querySingle,
                            void *queryFree,
                            void *copyToken,
                            void *consume) {
    OGQueryCreate create = (OGQueryCreate)queryCreate;
    OGQuerySetClass setClass = (OGQuerySetClass)querySetClass;
    OGQuerySetGroupIDs setIDs = (OGQuerySetGroupIDs)querySetGroupIDs;
    OGQuerySetFlags setFlags = (OGQuerySetFlags)querySetFlags;
    OGQuerySetPart setPart = (OGQuerySetPart)querySetPart;
    OGQuerySingleResult single = (OGQuerySingleResult)querySingle;
    OGQueryFree freeQuery = (OGQueryFree)queryFree;
    OGCopySandboxToken copy = (OGCopySandboxToken)copyToken;
    OGConsumeExtension consumeExtension = (OGConsumeExtension)consume;

    void *query = create();
    if (!query) {
        return OGWorseQueryCacheBusy;
    }

    xpc_object_t identifier = xpc_string_create(group.UTF8String);
    if (!identifier) {
        freeQuery(query);
        return OGWorseQueryCacheBusy;
    }

    setClass(query, 7);                 // app-group class
    setIDs(query, identifier);          // group whose Caches we swapped
    setPart(query, 3);                  // part 3 = Library/Caches
    // iOS 26.x needs the alternate flag word for app-group queries.
    setFlags(query, altFlags ? 0x0000000800000000ULL : 0x0000008000000000ULL);
#if !OS_OBJECT_USE_OBJC
    xpc_release(identifier);
#endif

    void *result = single(query);
    if (!result) {
        freeQuery(query);
        return OGWorseQueryQueryRejected;
    }

    char *token = copy(result);
    if (!token || token[0] == '\0') {
        if (token) {
            free(token);
        }
        freeQuery(query);
        return OGWorseQueryNoToken;
    }

    int64_t handle = consumeExtension(token);
    free(token);
    freeQuery(query);
    return handle >= 0 ? handle : OGWorseQueryTokenRefused;
}

int64_t og_wq_grant(NSString *path,
                    NSString *_Nullable group,
                    NSString *_Nullable *_Nullable error) {
    OGSetError(error, nil);

    if (path.length == 0 || ![path isAbsolutePath]) {
        OGSetError(error, @"invalid path");
        return OGWorseQueryInvalidPath;
    }
    if (!og_wq_os_supported()) {
        OGSetError(error, @"this iOS build no longer carries the worse_query behaviour");
        return OGWorseQueryMissingSymbols;
    }

    NSString *root = OGGroupRoot(group);
    if (!root) {
        OGSetError(error, @"app group container unavailable (entitlement missing?)");
        return OGWorseQueryNoAppGroup;
    }

    struct stat targetStat;
    if (lstat(path.fileSystemRepresentation, &targetStat) != 0) {
        OGSetError(error, [@"target does not exist: "
            stringByAppendingString:OGErrnoText(errno)]);
        return OGWorseQueryInvalidPath;
    }

    void *manager = dlopen("/usr/lib/system/libsystem_containermanager.dylib",
                           RTLD_NOW | RTLD_LOCAL);
    if (!manager) {
        OGSetError(error, @"libsystem_containermanager not loadable");
        return OGWorseQueryMissingSymbols;
    }

    void *queryCreate = dlsym(manager, "container_query_create");
    void *querySetClass = dlsym(manager, "container_query_set_class");
    void *querySetGroupIDs = dlsym(manager, "container_query_set_group_identifiers");
    void *querySetFlags = dlsym(manager, "container_query_operation_set_flags");
    void *querySetPart = dlsym(manager, "container_query_operation_set_part");
    void *querySingle = dlsym(manager, "container_query_get_single_result");
    void *queryFree = dlsym(manager, "container_query_free");
    void *copyToken = dlsym(manager, "container_copy_sandbox_token");
    void *consume = dlsym(RTLD_DEFAULT, "sandbox_extension_consume");

    if (!queryCreate || !querySetClass || !querySetGroupIDs || !querySetFlags ||
        !querySetPart || !querySingle || !queryFree || !copyToken || !consume) {
        dlclose(manager);
        OGSetError(error, @"container_query symbols missing");
        return OGWorseQueryMissingSymbols;
    }

    NSString *library = [root stringByAppendingPathComponent:@"Library"];
    if (![[NSFileManager defaultManager] createDirectoryAtPath:library
                                   withIntermediateDirectories:YES
                                                    attributes:nil
                                                         error:nil]) {
        dlclose(manager);
        OGSetError(error, @"cannot create App Group Library");
        return OGWorseQueryCacheBusy;
    }

    NSString *lockPath = [library stringByAppendingPathComponent:@(kOGLockName)];
    int lock = open(lockPath.fileSystemRepresentation, O_CREAT | O_RDWR | O_CLOEXEC, 0600);
    if (lock < 0) {
        dlclose(manager);
        OGSetError(error, [@"cannot open token cache lock: "
            stringByAppendingString:OGErrnoText(errno)]);
        return OGWorseQueryCacheBusy;
    }
    if (flock(lock, LOCK_EX | LOCK_NB) != 0) {
        close(lock);
        dlclose(manager);
        OGSetError(error, @"another grant is using the App Group cache");
        return OGWorseQueryCacheBusy;
    }

    int64_t handle = OGWorseQuerySwapFailed;
    @try {
        // A previous run may have died mid-swap; repair before swapping again.
        OGSwapEnd(library);
        if (!OGSwapBegin(library, path, error)) {
            handle = OGWorseQuerySwapFailed;
        } else {
            BOOL altFlags = NSProcessInfo.processInfo.operatingSystemVersion.majorVersion == 26;
            handle = OGQueryToken(group, altFlags,
                                  queryCreate, querySetClass, querySetGroupIDs,
                                  querySetFlags, querySetPart, querySingle,
                                  queryFree, copyToken, consume);
            if (handle < 0) {
                OGSetError(error, og_wq_error_text(handle));
            }
        }
    } @catch (NSException *exception) {
        OGSetError(error, [NSString stringWithFormat:@"exception: %@", exception.reason]);
        handle = OGWorseQuerySwapFailed;
    } @finally {
        OGSwapEnd(library);
        flock(lock, LOCK_UN);
        close(lock);
        dlclose(manager);
    }

    return handle;
}

void og_wq_release(int64_t handle) {
    if (handle < 0) {
        return;
    }
    OGReleaseExtension release =
        (OGReleaseExtension)dlsym(RTLD_DEFAULT, "sandbox_extension_release");
    if (release) {
        release(handle);
    }
}
