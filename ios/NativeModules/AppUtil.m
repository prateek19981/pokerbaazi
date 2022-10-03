#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppUtil, NSObject)

RCT_EXTERN_METHOD(setDefaultIcon: (RCTPromiseResolveBlock *)resolve withRejecter:(RCTPromiseRejectBlock *)reject)
RCT_EXTERN_METHOD(setNewIcon: (RCTPromiseResolveBlock *)resolve withRejecter:(RCTPromiseRejectBlock *)reject)

@end
