#import "ShieldModule.h"
@implementation ShieldModule

RCT_EXPORT_MODULE(ShieldModule);

static BOOL isShieldInitialized = NO;

RCT_EXPORT_METHOD(initShield)
{
  @try {
    if (!isShieldInitialized) {
      NSString *siteID = [[NSBundle mainBundle] objectForInfoDictionaryKey:@"shield_site_id"];
      NSString *secretKey = [[NSBundle mainBundle] objectForInfoDictionaryKey:@"shield_secret_key"];
      Configuration *config = [[Configuration alloc] initWithSiteId:siteID secretKey:secretKey];
      config.deviceShieldCallback = self;
      [Shield setUpWith:config];
      isShieldInitialized = YES;

    }
  }
  @catch (NSException *exception) {
    NSLog(@"%@", exception.reason);
  }
}

// get session id from shield sdk
RCT_EXPORT_BLOCKING_SYNCHRONOUS_METHOD(getSessionId) {
  @try {
    [self initShield];
    if (isShieldInitialized) {
      return [[Shield shared]sessionId];
    }
    return @"";
  }
  @catch (NSException *exception) {
    NSLog(@"%@", exception.reason);
    return @"";
  }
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

RCT_EXPORT_METHOD(sendAttributes: (NSString *)screenName data: (NSDictionary *)data)
{
  @try {
    if (isShieldInitialized) {
      [[Shield shared] setDeviceResultStateListener:^{ // check whether device fingerprinting is completed
        [[Shield shared] sendAttributesWithScreenName:screenName data: data];
      }];
    }
  }
  @catch (NSException *exception) {
    NSLog(@"%@", exception.reason);
  }
}

- (NSArray<NSString *> *)supportedEvents {
  return @[@"ShieldDeviceResultsSuccess", @"ShieldDeviceResultsFailure"];
}

- (void)didErrorWithError:(NSError *)error
{
//  [self sendEventWithName:@"ShieldDeviceResultsFailure" body: error];
}

- (void)didSuccessWithResult:(NSDictionary<NSString *,id> *)result
{
//  [self sendEventWithName:@"ShieldDeviceResultsSuccess" body: result];
}

@end
