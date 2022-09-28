#import <Foundation/Foundation.h>
#import <CleverTap.h>
#import <CleverTap+DisplayUnit.h>
#import "React/RCTBridgeModule.h"

@interface CTNativeDisplay : UIViewController<RCTBridgeModule,CleverTapDisplayUnitDelegate>
@end
