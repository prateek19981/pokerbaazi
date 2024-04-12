#import <React/RCTBridgeDelegate.h>
#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import <React/RCTConvert.h>
#import <React/RCTAppSetupUtils.h>

#import <UIKit/UIKit.h>
#import <Expo/Expo.h>
#import <Foundation/Foundation.h>
#import <UserNotifications/UNUserNotificationCenter.h>
#import <UserNotifications/UserNotifications.h>
#import <CleverTap.h>
#import <CleverTap+InAppNotifications.h>
#import <Plotline/Plotline.h>

#import <RNBootSplash.h>
#import <Firebase.h>
#import <CodePush/CodePush.h>
#import <RNBranch/RNBranch.h>
#import <FBSDKCoreKit/FBSDKCoreKit-swift.h>
#import <SDWebImageWebPCoder/SDWebImageWebPCoder.h>
#import <TrueSDK/TrueSDK.h>
#import <HPWebKit/HPWebKit.h>
#import "AppPerformance.h"

#ifdef FB_SONARKIT_ENABLED
  #import <FlipperKit/FlipperClient.h>
  #import <FlipperKitLayoutPlugin/FlipperKitLayoutPlugin.h>
  #import <FlipperKitNetworkPlugin/FlipperKitNetworkPlugin.h>
  #import <FlipperKitReactPlugin/FlipperKitReactPlugin.h>
  #import <FlipperKitUserDefaultsPlugin/FKUserDefaultsPlugin.h>
  #import <SKIOSNetworkPlugin/SKIOSNetworkAdapter.h>
#endif

#if RCT_NEW_ARCH_ENABLED
  #import <React/CoreModulesPlugins.h>
  #import <React/RCTCxxBridgeDelegate.h>
  #import <React/RCTFabricSurfaceHostingProxyRootView.h>
  #import <React/RCTSurfacePresenter.h>
  #import <React/RCTSurfacePresenterBridgeAdapter.h>
  #import <ReactCommon/RCTTurboModuleManager.h>

  #import <react/config/ReactNativeConfig.h>

  @interface AppDelegate : EXAppDelegateWrapper<RCTCxxBridgeDelegate, RCTTurboModuleManagerDelegate> {
    RCTTurboModuleManager *_turboModuleManager;
    RCTSurfacePresenterBridgeAdapter *_bridgeAdapter;
    std::shared_ptr<const facebook::react::ReactNativeConfig> _reactNativeConfig;
    facebook::react::ContextContainer::Shared _contextContainer;

    @property (nonatomic, strong) NSDictionary *launchOptions;

    // keep a reference to the React Native VC
    @property (nonatomic, strong) UIViewController *reactNativeViewController;
    @property (nonatomic, strong) UINavigationController *navigationController;
  }
  @end

#else

  @interface AppDelegate : EXAppDelegateWrapper<RCTBridgeDelegate>

    @property (nonatomic, strong) NSDictionary *launchOptions;

    // keep a reference to the React Native VC
    @property (nonatomic, strong) UIViewController *reactNativeViewController;
    @property (nonatomic, strong) UINavigationController *navigationController;

  @end

#endif
