#import "BuildConfig.h"

@implementation BuildConfig

RCT_EXPORT_MODULE()

-(NSDictionary *)constantsToExport {
  NSBundle *mainBundle = [NSBundle mainBundle];
  NSString *versionName = [mainBundle objectForInfoDictionaryKey: @"CFBundleShortVersionString"];
  NSString *buildType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"BUILD_TYPE"] ?: @"";
    return @{
        @"BUILD_TYPE": buildType,
        @"VERSION_NAME": versionName
    };
}

+(BOOL)requiresMainQueueSetup {
  return NO;
}

@end
