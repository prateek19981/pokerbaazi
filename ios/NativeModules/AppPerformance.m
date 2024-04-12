#import "AppPerformance.h"

@implementation AppPerformance

FIRTrace *initTrace;
FIRTrace *splashTrace;

RCT_EXPORT_MODULE(AppPerformance);


RCT_EXPORT_METHOD(stopSplashTrace)
{
    [splashTrace stop];
}

+ (void)startSplashTrace {
    splashTrace = [FIRPerformance startTraceWithName:@"SPLASH_LOAD_TIME"];
}

+ (void)startAppInitTrace {
    initTrace = [FIRPerformance startTraceWithName:@"APP_INIT_TIME"];
}

RCT_EXPORT_METHOD(stopAppInitTrace)
{
  [initTrace stop];
}

@end
