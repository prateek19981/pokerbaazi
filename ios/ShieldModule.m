#import "ShieldModule.h"
@implementation ShieldModule

RCT_EXPORT_MODULE(ShieldModule);

- (Boolean)isShieldInitialized {
  return true;
}

RCT_EXPORT_METHOD(initShield: (NSString *)siteID secretKey: (NSString *)secretKey)
{
  Configuration *config = [[Configuration alloc] initWithSiteId:siteID secretKey:secretKey];
  config.deviceShieldCallback = self;
  [Shield setUpWith:config];
}

// get session id from shield sdk
RCT_EXPORT_BLOCKING_SYNCHRONOUS_METHOD(getSessionId) {
  return [[Shield shared]sessionId];
}

// get device result to shield
RCT_EXPORT_METHOD(getDeviceResult:(RCTResponseSenderBlock)successCallback errorCallback: (RCTResponseSenderBlock)errorCallback)
{
  [[Shield shared] setDeviceResultStateListener:^{ // check whether device result assessment is complete
     NSDictionary<NSString *, id> *result = [[Shield shared] getLatestDeviceResult];
     if (result != NULL) {
       successCallback(@[result]);
     }

     NSError *error = [[Shield shared] getErrorResponse];
     if (error != NULL) {
       errorCallback(@[error]);
     }
  }];

}

//RCT_EXPORT_METHOD(sendAttributes: (NSString *)screenName data: (NSDictionary *)data)
//{
//  [[Shield shared] setDeviceResultStateListener:^{
//        [[Shield shared] sendAttributesWithScreenName:screenName, data: data];
// }];
//}

- (NSArray<NSString *> *)supportedEvents {
  return @[@"ShieldDeviceResultsSuccess", @"ShieldDeviceResultsFailure"];
}

- (void)didErrorWithError:(NSError *)error
{
  [self sendEventWithName:@"ShieldDeviceResultsFailure" body: error];
}

- (void)didSuccessWithResult:(NSDictionary<NSString *,id> *)result
{
  [self sendEventWithName:@"ShieldDeviceResultsSuccess" body: result];
}

@end
