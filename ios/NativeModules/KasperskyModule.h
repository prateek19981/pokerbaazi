#import <Foundation/Foundation.h>
#import <KfpMobileKit/KfpMobileKit.h>
#import <React/RCTBridgeModule.h>

@interface KasperskyModule : NSObject <RCTBridgeModule>

//// Method to activate the KFP Mobile Kit with promise resolution
- (void)activate:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

//// Method to check if KFP Mobile Kit is activated with promise resolution
- (void)checkIfActivated:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

// Method to retrieve deviceTagwith promise resolution
- (void)getDeviceTag:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

//// Method to analyze the environment with promise resolution
- (void)analyzeEnvironment:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

//// Method to send a login event with promise resolution (assuming it should be updated to use promises)
- (void)sendLogin:(NSString *)userId userName:(NSString *)userName resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject

//// Method to send geolocation event (assuming it should also be updated)
- (void)sendGeolocation:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

//// Method to send session ID with promise resolution
- (void)sendSessionId:(NSString *)sessionId resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject

//// Method to send a logout event with promise resolution
- (void)sendLogout:(RCTPromiseResolveBlock)resolve
          reject:(RCTPromiseRejectBlock)reject);

@end
