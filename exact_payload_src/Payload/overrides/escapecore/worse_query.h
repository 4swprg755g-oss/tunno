//
//  worse_query.h
//  OGIOS — EscapeCore v2
//
//  Transplant of the worse_query technique by Taj C (forcequitOS),
//  https://github.com/forcequitOS/worse_query — GPL-3.0-or-later.
//  The token cache (App Group Library/Caches) is handled defensively here so an
//  interrupted grant can never leave another app sharing the group broken.
//
//  Requires the com.apple.security.application-groups entitlement.
//

#ifndef og_worse_query_h
#define og_worse_query_h

#import <Foundation/Foundation.h>
#include <stdint.h>
#include <stdbool.h>

NS_ASSUME_NONNULL_BEGIN

/// Negative codes returned by og_wq_grant().
typedef NS_ENUM(int64_t, OGWorseQueryError) {
    OGWorseQueryOK              = 0,
    OGWorseQueryInvalidPath     = -1,
    OGWorseQueryNoAppGroup      = -2,
    OGWorseQueryMissingSymbols  = -3,
    OGWorseQueryCacheBusy       = -4,
    OGWorseQuerySwapFailed      = -5,
    OGWorseQueryQueryRejected   = -6,
    OGWorseQueryNoToken         = -7,
    OGWorseQueryTokenRefused    = -8
};

/// Grants a sandbox extension covering `path` (recursively when it is a
/// folder). Returns a handle >= 0 on success. The handle only has to be
/// released with og_wq_release() when the app stops browsing outside.
int64_t og_wq_grant(NSString *path,
                    NSString *_Nullable group,
                    NSString *_Nullable *_Nullable error);

/// Releases a handle returned by og_wq_grant().
void og_wq_release(int64_t handle);

/// Repairs an App Group Library/Caches an interrupted grant left in.
/// Call once per launch, before the first grant. YES when it is usable.
BOOL og_wq_recover(NSString *_Nullable group);

/// YES when this iOS build still has the containermanagerd behaviour
/// worse_query depends on (26.0 – 26.7.x and 27.0 – 27.2).
BOOL og_wq_os_supported(void);

/// Human readable state of the App Group cache, for the log / Settings.
NSString *og_wq_cache_state(NSString *_Nullable group);

/// Human readable description of an og_wq_grant() result.
NSString *og_wq_error_text(int64_t code);

NS_ASSUME_NONNULL_END

#endif /* og_worse_query_h */
