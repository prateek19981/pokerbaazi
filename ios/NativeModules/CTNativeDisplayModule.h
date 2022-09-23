//
//  CTNativeDisplayModule.h
//  PokerBaazi
//
//  Created by Pradeep Dan Charan on 25/08/22.
//

#import <Foundation/Foundation.h>
#import <CleverTap.h>
#import <CleverTap+DisplayUnit.h>
#import "React/RCTBridgeModule.h"



NS_ASSUME_NONNULL_BEGIN

@interface CTNativeDisplayModule : UIViewController<RCTBridgeModule,CleverTapDisplayUnitDelegate>
@end

NS_ASSUME_NONNULL_END
