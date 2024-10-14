#import <React/RCTBridgeModule.h>
#import <React/RCTBridge.h>
#import <React/RCTLog.h>

@interface RCT_EXTERN_MODULE(KasperskyModule, NSObject)
  RCT_EXTERN_METHOD(activate:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(checkIfActivated:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(getDeviceTag:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(sendLogin:(NSString *)userId userName:(NSString *)userName resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(analyzeEnvironment:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(sendGeolocation:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(sendSessionId:(NSString *)sessionId resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
  RCT_EXTERN_METHOD(sendLogout:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject)
@end



