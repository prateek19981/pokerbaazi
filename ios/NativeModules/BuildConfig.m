#import "BuildConfig.h"

@implementation BuildConfig

RCT_EXPORT_MODULE()

-(NSDictionary *)constantsToExport {
    NSBundle *mainBundle = [NSBundle mainBundle];
    NSString *versionName = [mainBundle objectForInfoDictionaryKey: @"CFBundleShortVersionString"];
    NSString *buildType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"BUILD_TYPE"] ?: @"";
    NSString *mode = (NSString *) [mainBundle objectForInfoDictionaryKey:@"MODE"] ?: @"";
    NSString *appType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"APP_TYPE"] ?: @"";
    NSString *pusherAppKey = (NSString *) [mainBundle objectForInfoDictionaryKey:@"PUSHER_APP_KEY"] ?: @"";
    NSString *razorpayKey = (NSString *) [mainBundle objectForInfoDictionaryKey:@"RAZORPAY_KEY"] ?: @"";
    NSString *plotlineApiKey = (NSString *) [mainBundle objectForInfoDictionaryKey:@"PLOTLINE_API_KEY"] ?: @"";
    return @{
        @"MODE": mode,
        @"BUILD_TYPE": buildType,
        @"VERSION_NAME": versionName,
        @"APP_TYPE": appType,
        @"PUSHER_APP_KEY": pusherAppKey,
        @"RAZORPAY_KEY": razorpayKey,
        @"PLOTLINE_API_KEY": plotlineApiKey
    };
}

+(BOOL)requiresMainQueueSetup {
  return NO;
}

@end
