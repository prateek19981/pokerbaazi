#import "BuildConfig.h"

@implementation BuildConfig

RCT_EXPORT_MODULE()

-(NSDictionary *)constantsToExport {
    NSBundle *mainBundle = [NSBundle mainBundle];
    NSString *versionName = [mainBundle objectForInfoDictionaryKey: @"CFBundleShortVersionString"];
    NSString *buildType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"BUILD_TYPE"] ?: @"";
    NSString *mode = (NSString *) [mainBundle objectForInfoDictionaryKey:@"MODE"] ?: @"";
    NSString *appType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"APP_TYPE"] ?: @"";
    return @{
        @"MODE": mode,
        @"BUILD_TYPE": buildType,
        @"VERSION_NAME": versionName,
        @"APP_TYPE": appType
    };
}

+(BOOL)requiresMainQueueSetup {
  return NO;
}

@end
