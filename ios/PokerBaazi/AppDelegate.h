#import <RCTAppDelegate.h>
#import <UIKit/UIKit.h>
#import <Expo/Expo.h>

#import <UserNotifications/UNUserNotificationCenter.h>
#import <UserNotifications/UserNotifications.h>
#import <CleverTap.h>
#import <CleverTap+InAppNotifications.h>
#import <Plotline/Plotline-Swift.h>

#import <RNBootSplash.h>
#import <Firebase.h>
#import <CodePush/CodePush.h>
#import <RNBranch/RNBranch.h>
#import <SDWebImageWebPCoder/SDWebImageWebPCoder.h>
#import <HPWebKit/HPWebKit-Swift.h>

#import <AuthenticationServices/AuthenticationServices.h>
#import <SafariServices/SafariServices.h>
#import <FBSDKCoreKit/FBSDKCoreKit-swift.h>

@interface AppDelegate : EXAppDelegateWrapper <UNUserNotificationCenterDelegate>

  // keep a reference to the React Native VC
  @property (nonatomic, strong) UIViewController *reactNativeViewController;

@end
