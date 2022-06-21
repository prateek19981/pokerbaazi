#import <React/RCTBridgeDelegate.h>
#import <UIKit/UIKit.h>

#import <Foundation/Foundation.h>
#import <UMCore/UMAppDelegateWrapper.h>

#import <UserNotifications/UNUserNotificationCenter.h>
#import <CleverTap.h>

@interface AppDelegate : UMAppDelegateWrapper <UIApplicationDelegate, RCTBridgeDelegate>

@property (nonatomic, strong) UIWindow *window;

@end
