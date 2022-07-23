#import <React/RCTBridgeDelegate.h>
#import <UIKit/UIKit.h>

#import <Foundation/Foundation.h>
#import <UMCore/UMAppDelegateWrapper.h>

#import <UserNotifications/UNUserNotificationCenter.h>
#import <CleverTap.h>

#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>

#import <React/RCTAppSetupUtils.h>

#import <RNBootSplash.h>

#import <UMCore/UMModuleRegistry.h>
#import <UMReactNativeAdapter/UMNativeModulesProxy.h>
#import <UMReactNativeAdapter/UMModuleRegistryAdapter.h>

#import <Firebase.h>
#import <UserNotifications/UserNotifications.h>

#import <CodePush/CodePush.h>
#import <RNBranch/RNBranch.h>
#import <FBSDKCoreKit/FBSDKCoreKit.h>
#import <FBSDKLoginKit/FBSDKLoginKit.h>

#import <SDWebImageWebPCoder/SDWebImageWebPCoder.h>
#import "TrueSDK/TrueSDK.h"
#import "HPWebKit/HPWebKit.h"

#if RCT_NEW_ARCH_ENABLED
  #import <React/CoreModulesPlugins.h>
  #import <React/RCTCxxBridgeDelegate.h>
  #import <React/RCTFabricSurfaceHostingProxyRootView.h>
  #import <React/RCTSurfacePresenter.h>
  #import <React/RCTSurfacePresenterBridgeAdapter.h>
  #import <ReactCommon/RCTTurboModuleManager.h>

  #import <react/config/ReactNativeConfig.h>

  @interface AppDelegate : UMAppDelegateWrapper<RCTCxxBridgeDelegate, RCTTurboModuleManagerDelegate> {
    RCTTurboModuleManager *_turboModuleManager;
    RCTSurfacePresenterBridgeAdapter *_bridgeAdapter;
    std::shared_ptr<const facebook::react::ReactNativeConfig> _reactNativeConfig;
    facebook::react::ContextContainer::Shared _contextContainer;

    @property (nonatomic, strong) UMModuleRegistryAdapter *moduleRegistryAdapter;
    @property (nonatomic, strong) NSDictionary *launchOptions;

    // keep a reference to the React Native VC
    @property (nonatomic, strong) UIViewController *reactNativeViewController;
    @property (nonatomic, strong) UINavigationController *navigationController;
  }
  @end

#else

  @interface AppDelegate : UMAppDelegateWrapper<RCTBridgeDelegate>

    @property (nonatomic, strong) UMModuleRegistryAdapter *moduleRegistryAdapter;
    @property (nonatomic, strong) NSDictionary *launchOptions;

    // keep a reference to the React Native VC
    @property (nonatomic, strong) UIViewController *reactNativeViewController;
    @property (nonatomic, strong) UINavigationController *navigationController;

  @end

#endif
