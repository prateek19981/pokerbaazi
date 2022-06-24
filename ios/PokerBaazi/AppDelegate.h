#import <Foundation/Foundation.h>
#import <React/RCTBridgeDelegate.h>
#import <UIKit/UIKit.h>

#import <UMCore/UMAppDelegateWrapper.h>
#import <UMReactNativeAdapter/UMModuleRegistryAdapter.h>

#import <UserNotifications/UNUserNotificationCenter.h>
#import <CleverTap.h>
#import "RNScreens/RNSScreen.h"

@interface AppDelegate : UMAppDelegateWrapper <UIApplicationDelegate, RCTBridgeDelegate, UNUserNotificationCenterDelegate>

  @property (nonatomic, strong) UMModuleRegistryAdapter *moduleRegistryAdapter;
  @property (nonatomic, strong) NSDictionary *launchOptions;

  // keep a reference to the React Native VC
@property (nonatomic, strong) UIViewController *reactNativeViewController;
@property (nonatomic, strong) UINavigationController *navigationController;

@end
