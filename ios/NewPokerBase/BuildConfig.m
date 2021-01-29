#import "BuildConfig.h"

@implementation BuildConfig

RCT_EXPORT_MODULE()

-(NSDictionary *)constantsToExport {
  NSBundle *mainBundle = [NSBundle mainBundle];
  NSString *shortVersionString = [mainBundle objectForInfoDictionaryKey: @"CFBundleShortVersionString"];
  NSString *targetName = (NSString *) [mainBundle objectForInfoDictionaryKey:@"MODE"] ?: @"";
    return @{
        @"MODE": targetName,
        @"VERSION_NAME": shortVersionString
    };
}

+(BOOL)requiresMainQueueSetup {
  return NO;
}

@end
