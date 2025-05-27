#import "BuildConfig.h"

@implementation BuildConfig

+ (NSString *) buildType {
  NSBundle *mainBundle = [NSBundle mainBundle];
  return (NSString *) [mainBundle objectForInfoDictionaryKey:@"BUILD_TYPE"] ?: @"";
}

RCT_EXPORT_MODULE()

-(NSDictionary *)constantsToExport {
    NSBundle *mainBundle = [NSBundle mainBundle];
    NSString *MODE = (NSString *) [mainBundle objectForInfoDictionaryKey:@"MODE"] ?: @"";
    NSString *BUILD_TYPE = (NSString *) [mainBundle objectForInfoDictionaryKey:@"BUILD_TYPE"] ?: @"";
    NSString *VERSION_NAME = [mainBundle objectForInfoDictionaryKey: @"CFBundleShortVersionString"];
    NSString *APP_TYPE = (NSString *) [mainBundle objectForInfoDictionaryKey:@"APP_TYPE"] ?: @"";
    NSString *PUSHER_APP_KEY = (NSString *) [mainBundle objectForInfoDictionaryKey:@"PUSHER_APP_KEY"] ?: @"";
    NSString *RAZORPAY_KEY = (NSString *) [mainBundle objectForInfoDictionaryKey:@"RAZORPAY_KEY"] ?: @"";
    NSString *PLOTLINE_API_KEY = (NSString *) [mainBundle objectForInfoDictionaryKey:@"PLOTLINE_API_KEY"] ?: @"";
    NSString *SHIELD_SITE_ID = (NSString *) [mainBundle objectForInfoDictionaryKey:@"SHIELD_SITE_ID"] ?: @"";
    NSString *SHIELD_SECRET_KEY = (NSString *) [mainBundle objectForInfoDictionaryKey:@"SHIELD_SECRET_KEY"] ?: @"";
    NSString *DATADOG_APPLICATION_ID = (NSString *) [mainBundle objectForInfoDictionaryKey:@"DATADOG_APPLICATION_ID"] ?: @"";
    NSString *DATADOG_CLIENT_TOKEN = (NSString *) [mainBundle objectForInfoDictionaryKey:@"DATADOG_CLIENT_TOKEN"] ?: @"";
    return @{
        @"MODE": MODE,
        @"BUILD_TYPE": BUILD_TYPE,
        @"VERSION_NAME": VERSION_NAME,
        @"APP_TYPE": APP_TYPE,
        @"PUSHER_APP_KEY": PUSHER_APP_KEY,
        @"RAZORPAY_KEY": RAZORPAY_KEY,
        @"PLOTLINE_API_KEY": PLOTLINE_API_KEY,
        @"SHIELD_SITE_ID": SHIELD_SITE_ID,
        @"SHIELD_SECRET_KEY": SHIELD_SECRET_KEY,
        @"DATADOG_APPLICATION_ID": DATADOG_APPLICATION_ID,
        @"DATADOG_CLIENT_TOKEN": DATADOG_CLIENT_TOKEN
    };
}

+(BOOL)requiresMainQueueSetup {
  return NO;
}

@end
