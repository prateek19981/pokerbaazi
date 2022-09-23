//
//  CTNativeDisplayModule.m
//  PokerBaazi
//
//  Created by Pradeep Dan Charan on 25/08/22.
//

#import "CTNativeDisplayModule.h"
#import <CleverTap.h>
#import <CleverTap+DisplayUnit.h>


@implementation CTNativeDisplayModule
RCT_EXPORT_MODULE();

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



@end
