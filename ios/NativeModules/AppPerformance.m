#import "AppPerformance.h"
#import "BuildConfig.h"

@implementation AppPerformance

FIRTrace *initTrace;
FIRTrace *splashTrace;
FIRTrace *loadTrace;

RCT_EXPORT_MODULE(AppPerformance);


RCT_EXPORT_METHOD(stopSplashTrace)
{
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        [splashTrace stop];
    }
}

+ (void)startSplashTrace {
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        splashTrace = [FIRPerformance startTraceWithName:@"SPLASH_LOAD_TIME"];
    }
}

RCT_EXPORT_METHOD(startAppInitTrace){
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        initTrace = [FIRPerformance startTraceWithName:@"APP_INIT_TIME"];
    }
}

RCT_EXPORT_METHOD(stopAppInitTrace)
{
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        [initTrace stop];
    }
}

+ (void)startAppLoadTrace 
{
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        loadTrace = [FIRPerformance startTraceWithName:@"APP_LOAD_TIME"];
    }
}

RCT_EXPORT_METHOD(stopAppLoadTrace)
{
    if(![[BuildConfig buildType] isEqual: @"debug"]){
        [loadTrace stop];
    }
}

@end
