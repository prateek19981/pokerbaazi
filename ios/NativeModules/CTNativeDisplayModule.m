#import "CTNativeDisplayModule.h"
#import <CleverTap.h>
#import <CleverTap+DisplayUnit.h>


@implementation CTNativeDisplay

RCT_EXPORT_MODULE(CTNativeDisplay);

- (void)viewDidLoad {
    [super viewDidLoad];
    [[CleverTap sharedInstance] setDisplayUnitDelegate:self];
}



- (void)displayUnitsUpdated:(NSArray<CleverTapDisplayUnit *>*_Nonnull)displayUnits {
       // you will get display units here
    NSArray <CleverTapDisplayUnit *> *units = displayUnits;
}

- (NSDictionary *)getDisplayUnits{
  NSArray<CleverTapDisplayUnit *> *items = [[CleverTap sharedInstance] getAllDisplayUnits];
  NSDictionary *dict = [NSDictionary dictionaryWithObjects:items
                                     forKeys:[items valueForKey:@"intField"]];
  NSLog(@"%@", dict);
  return dict;
}

RCT_EXPORT_METHOD(getCTDisplayUnits:(RCTPromiseResolveBlock) resolve reject: (RCTPromiseRejectBlock)reject){
//  NSArray *items = [[CleverTap sharedInstance] getAllDisplayUnits];
  NSArray<CleverTapDisplayUnit *> *data = [[CleverTap sharedInstance] getAllDisplayUnits];
  NSLog(@"%@ Native units", data);
  resolve(data);
}

//
// + (BOOL)requiresMainQueueSetup
// {
//   return NO;
// }

@end
