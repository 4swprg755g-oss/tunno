//
//  mcm_gestalt.h
//  OGIOS — EscapeCore v2
//
//  MobileGestalt cache access through the class-13 MobileContainerManager query
//  described by 0xjohnnydev (https://github.com/0xjohnnydev/MobileHouseArrest-PoC)
//  and used by Gester (https://github.com/sasobhabha/Gester) on iOS 27.x.
//
//  This route grants read/write on the live MobileGestalt cache only. It does
//  not need the App Group entitlement and it is unrelated to app containers.
//

#ifndef og_mcm_gestalt_h
#define og_mcm_gestalt_h

#import <Foundation/Foundation.h>
#include <stdint.h>
#include <stdbool.h>

NS_ASSUME_NONNULL_BEGIN

/// The live MobileGestalt cache directory.
NSString *OGMobileGestaltCachePath(void);

/// The live MobileGestalt.plist.
NSString *OGMobileGestaltPlistPath(void);

/// Activates the class-13 route. Returns a handle >= 0 that must be released
/// with og_mg_release(), or a negative code:
///   -1 invalid request, -2 symbols missing, -3 query rejected, -4 no token.
int64_t og_mg_grant(NSString *_Nullable *_Nullable error);

/// Releases a handle returned by og_mg_grant().
void og_mg_release(int64_t handle);

/// YES when the plist can be opened for reading and writing right now.
BOOL og_mg_writable(void);

/// Human readable description of a og_mg_grant() result.
NSString *og_mg_error_text(int64_t code);

NS_ASSUME_NONNULL_END

#endif /* og_mcm_gestalt_h */
