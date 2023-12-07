#import "React/RCTBridgeModule.h"

@interface RCT_EXTERN_MODULE(TrueCallerAuthModule, NSObject)

//RCT_EXTERN_METHOD(isSDKUsable: (RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
//RCT_EXTERN_METHOD(authenticate: (RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(isSDKUsable)
RCT_EXTERN_METHOD(authenticate)

@end
