#import "AppDelegate.h"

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
#import "UIKit/UIKit.h"
#import "HPWebKit/HPWebKit.h"


#if RCT_NEW_ARCH_ENABLED
  #import <React/CoreModulesPlugins.h>
  #import <React/RCTCxxBridgeDelegate.h>
  #import <React/RCTFabricSurfaceHostingProxyRootView.h>
  #import <React/RCTSurfacePresenter.h>
  #import <React/RCTSurfacePresenterBridgeAdapter.h>
  #import <ReactCommon/RCTTurboModuleManager.h>

  #import <react/config/ReactNativeConfig.h>

  @interface AppDelegate () <RCTCxxBridgeDelegate, RCTTurboModuleManagerDelegate> {
    RCTTurboModuleManager *_turboModuleManager;
    RCTSurfacePresenterBridgeAdapter *_bridgeAdapter;
    std::shared_ptr<const facebook::react::ReactNativeConfig> _reactNativeConfig;
    facebook::react::ContextContainer::Shared _contextContainer;

    @property (nonatomic, strong) UMModuleRegistryAdapter *moduleRegistryAdapter;
    @property (nonatomic, strong) NSDictionary *launchOptions;

  }
  @end

#else

  @interface AppDelegate () <RCTBridgeDelegate>

    @property (nonatomic, strong) UMModuleRegistryAdapter *moduleRegistryAdapter;
    @property (nonatomic, strong) NSDictionary *launchOptions;

  @end

#endif

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  // Register WebP format support
  [[SDImageCodersManager sharedManager] addCoder:[SDImageWebPCoder sharedCoder]];

  // Clear keychain on first run in case of reinstallation
  // -- NOTE --
  // WHY? - Firebase maintains user's session in iOS keychain. On iOS after uninstalling the app and then reinstalling, Firebase session is still maintained which is a security flaw since the keychain associated with app is still present.
  // HOW? - We detect if it is the first launch of the app and if it is, we delete all the keychains associated with that app
  if (![[NSUserDefaults standardUserDefaults] objectForKey:@"FirstRun"]) {
    [[NSUserDefaults standardUserDefaults] setValue:@"NotFirstRun" forKey:@"FirstRun"];
    [[NSUserDefaults standardUserDefaults] synchronize];

    // Delete values from keychain here
    NSArray *secItemClasses = @[(__bridge id)kSecClassGenericPassword,
                         (__bridge id)kSecClassInternetPassword,
                         (__bridge id)kSecClassCertificate,
                         (__bridge id)kSecClassKey,
                         (__bridge id)kSecClassIdentity];
    for (id secItemClass in secItemClasses) {
      NSDictionary *spec = @{(__bridge id)kSecClass: secItemClass};
      SecItemDelete((__bridge CFDictionaryRef)spec);
    }
  }

  // Firebase
  if ([FIRApp defaultApp] == nil) {
    [FIRApp configure];
  }

  [[FBSDKApplicationDelegate sharedInstance] application:application didFinishLaunchingWithOptions:launchOptions];

  self.moduleRegistryAdapter = [[UMModuleRegistryAdapter alloc] initWithModuleRegistryProvider:[[UMModuleRegistryProvider alloc] init]];

  RCTAppSetupPrepareApp(application);

  RCTBridge *bridge = [[RCTBridge alloc] initWithDelegate:self launchOptions:launchOptions];

  #if RCT_NEW_ARCH_ENABLED
    _contextContainer = std::make_shared<facebook::react::ContextContainer const>();
    _reactNativeConfig = std::make_shared<facebook::react::EmptyReactNativeConfig const>();
    _contextContainer->insert("ReactNativeConfig", _reactNativeConfig);
    _bridgeAdapter = [[RCTSurfacePresenterBridgeAdapter alloc] initWithBridge:bridge contextContainer:_contextContainer];
    bridge.surfacePresenter = _bridgeAdapter.surfacePresenter;
  #endif

  UIView *rootView = RCTAppSetupDefaultRootView(bridge, @"PokerBaazi", nil);
  rootView.backgroundColor = [[UIColor alloc] initWithRed:1.0f green:1.0f blue:1.0f alpha:1];

  if (@available(iOS 13.0, *)) {
    rootView.backgroundColor = [UIColor systemBackgroundColor];
  } else {
    rootView.backgroundColor = [UIColor whiteColor];
  }

  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  self.window.rootViewController = rootViewController;
  [self.window makeKeyAndVisible];


  // Define UNUserNotificationCenter
  UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
  center.delegate = self;
  // BranchIO
  [RNBranch useTestInstance];
  [[Branch getInstance] setRequestMetadataKey:@"$clevertap_attribution_id" value:[[CleverTap sharedInstance] profileGetCleverTapAttributionIdentifier]];
  [RNBranch initSessionWithLaunchOptions:launchOptions isReferrable:YES];
  [CleverTap autoIntegrate];
  [super application:application didFinishLaunchingWithOptions:launchOptions];
  // App splash screen handling.
  NSBundle *mainBundle = [NSBundle mainBundle];
  NSString *appType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"APP_TYPE"] ?: @"";

  if([appType isEqualToString : @"school"]){
    [RNBootSplash initWithStoryboard:@"PokerSchoolSplash" rootView:rootView];
  } else {
    [RNBootSplash initWithStoryboard:@"PBShahidSplash" rootView:rootView];
  }

  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];

  // keep a reference to the React Native VC
  self.reactNativeViewController = [[UIViewController alloc] init];
  self.reactNativeViewController.view = rootView;
  UINavigationController *navigationController = [[UINavigationController alloc] initWithRootViewController:self.reactNativeViewController];
  navigationController.navigationBarHidden = true;
  self.window.rootViewController = navigationController;

  [self.window makeKeyAndVisible];

  [[HPKit sharedSDK] setup];

  return YES;
}

- (NSArray<id<RCTBridgeModule>> *)extraModulesForBridge:(RCTBridge *)bridge
{
  NSArray<id<RCTBridgeModule>> *extraModules = [_moduleRegistryAdapter extraModulesForBridge:bridge];
  // If you'd like to export some custom RCTBridgeModules that are not Expo modules, add them here!
  return extraModules;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

#if RCT_NEW_ARCH_ENABLED

#pragma mark - RCTCxxBridgeDelegate

- (std::unique_ptr<facebook::react::JSExecutorFactory>)jsExecutorFactoryForBridge:(RCTBridge *)bridge
{
  _turboModuleManager = [[RCTTurboModuleManager alloc] initWithBridge:bridge
                                                             delegate:self
                                                            jsInvoker:bridge.jsCallInvoker];
  return RCTAppSetupDefaultJsExecutorFactory(bridge, _turboModuleManager);
}

#pragma mark RCTTurboModuleManagerDelegate

- (Class)getModuleClassFromName:(const char *)name
{
  return RCTCoreModulesClassProvider(name);
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const std::string &)name
                                                      jsInvoker:(std::shared_ptr<facebook::react::CallInvoker>)jsInvoker
{
  return nullptr;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const std::string &)name
                                                     initParams:
                                                         (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return nullptr;
}

- (id<RCTTurboModule>)getModuleInstanceFromClass:(Class)moduleClass
{
  return RCTAppSetupDefaultModuleFromClass(moduleClass);
}

#endif

@end
