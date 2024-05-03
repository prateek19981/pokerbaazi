#import <React/RCTBridgeModule.h>
#import <FirebasePerformance/FirebasePerformance.h>

@interface AppPerformance : NSObject<RCTBridgeModule>

 + (void)startSplashTrace;
 + (void)startAppLoadTrace;

@end
