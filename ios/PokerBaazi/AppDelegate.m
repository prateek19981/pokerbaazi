#import "AppDelegate.h"

static NSString *const kRNConcurrentRoot = @"concurrentRoot";

#ifdef FB_SONARKIT_ENABLED
  static void InitializeFlipper(UIApplication *application) {
    FlipperClient *client = [FlipperClient sharedClient];
    SKDescriptorMapper *layoutDescriptorMapper = [[SKDescriptorMapper alloc] initWithDefaults];
    [client addPlugin:[[FlipperKitLayoutPlugin alloc] initWithRootNode:application withDescriptorMapper:layoutDescriptorMapper]];
    [client addPlugin:[[FKUserDefaultsPlugin alloc] initWithSuiteName:nil]];
    [client addPlugin:[FlipperKitReactPlugin new]];
    [client addPlugin:[[FlipperKitNetworkPlugin alloc] initWithNetworkAdapter:[SKIOSNetworkAdapter new]]];
    [client start];
  }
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
  
  [AppPerformance startAppInitTrace];

  #ifdef FB_SONARKIT_ENABLED
    InitializeFlipper(application);
  #endif

  [[FBSDKApplicationDelegate sharedInstance] application:application didFinishLaunchingWithOptions:launchOptions];

  RCTAppSetupPrepareApp(application);

  RCTBridge *bridge = [[RCTBridge alloc] initWithDelegate:self launchOptions:launchOptions];
  NSDictionary *initProps = [self prepareInitialProps];
  RCTRootView *rootView = [[RCTRootView alloc] initWithBridge:bridge moduleName:@"PokerBaazi" initialProperties:initProps];

  #if RCT_NEW_ARCH_ENABLED
    _contextContainer = std::make_shared<facebook::react::ContextContainer const>();
    _reactNativeConfig = std::make_shared<facebook::react::EmptyReactNativeConfig const>();
    _contextContainer->insert("ReactNativeConfig", _reactNativeConfig);
    _bridgeAdapter = [[RCTSurfacePresenterBridgeAdapter alloc] initWithBridge:bridge contextContainer:_contextContainer];
    bridge.surfacePresenter = _bridgeAdapter.surfacePresenter;
  #endif

  rootView.backgroundColor = [[UIColor alloc] initWithRed:1.0f green:1.0f blue:1.0f alpha:1];

  if (@available(iOS 13.0, *)) {
    rootView.backgroundColor = [UIColor systemBackgroundColor];
  } else {
    rootView.backgroundColor = [UIColor whiteColor];
  }

  // Define UNUserNotificationCenter
  UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
  center.delegate = self;

  [[Branch getInstance] setRequestMetadataKey:@"$clevertap_attribution_id" value:[[CleverTap sharedInstance] profileGetCleverTapAttributionIdentifier]];
  [RNBranch initSessionWithLaunchOptions:launchOptions isReferrable:YES];
  [[CleverTap sharedInstance] suspendInAppNotifications];
  [CleverTap autoIntegrate];
  #ifdef DEBUG
     [CleverTap setDebugLevel:CleverTapLogDebug];
  #else
     [CleverTap setDebugLevel:CleverTapLogOff];
  #endif
  [super application:application didFinishLaunchingWithOptions:launchOptions];

  // App splash screen handling.
  NSBundle *mainBundle = [NSBundle mainBundle];
  NSString *appType = (NSString *) [mainBundle objectForInfoDictionaryKey:@"APP_TYPE"] ?: @"";

  if([appType isEqualToString : @"school"]){
    [RNBootSplash initWithStoryboard:@"NewPokerSchoolSplash" rootView:rootView];
  } else {
    [RNBootSplash initWithStoryboard:@"PokerBaaziSplash" rootView:rootView];
  }
  
  [AppPerformance startSplashTrace];

  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];

  // keep a reference to the React Native VC
  self.reactNativeViewController = [self.reactDelegate createRootViewController];
  self.reactNativeViewController.view = rootView;
  UINavigationController *navigationController = [[UINavigationController alloc] initWithRootViewController:self.reactNativeViewController];
  navigationController.navigationBarHidden = true;
  self.window.rootViewController = navigationController;

  [self.window makeKeyAndVisible];

  [[HPKit sharedSDK] setup];

  return YES;
}

- (BOOL) application:(UIApplication *)application
    openURL:(NSURL *)url
    sourceApplication:(NSString *)sourceApplication
    annotation:(id)annotation {
      [[CleverTap sharedInstance] handleOpenURL:url sourceApplication:sourceApplication];
      return YES;
}

- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  if ([url.scheme rangeOfString:@"plotline"].location != NSNotFound) {
    [Plotline initAlong:url];
    return YES;
  }

  [RNBranch application:app openURL:url options:options];
  [[CleverTap sharedInstance] handleOpenURL:url sourceApplication:nil];
  return YES;
}

- (void)openURL:(NSURL*)url options:(NSDictionary<NSString *, id> *)options
completionHandler:(void (^ __nullable)(BOOL success))completion {
    [[CleverTap sharedInstance] handleOpenURL:url sourceApplication:nil];
    if (completion) {
        completion(YES);
    }
}

/** For iOS 10 and above - Background **/
- (void)userNotificationCenter:(UNUserNotificationCenter *)center didReceiveNotificationResponse:(UNNotificationResponse *)response withCompletionHandler:(void (^)(void))completionHandler {
  /** For iOS 10 and above.
   Use this method to perform the tasks associated with your app’s custom actions. When the user responds to a notification, the system calls this method with the results. You use this method to perform the task associated with that action, if at all. At the end of your implementation, you must call the completionHandler block to let the system know that you are done processing the notification.

   You specify your app’s notification types and custom actions using UNNotificationCategory and UNNotificationAction objects. You create these objects at initialization time and register them with the user notification center. Even if you register custom actions, the action in the response parameter might indicate that the user dismissed the notification without performing any of your actions.

   If you do not implement this method, your app never responds to custom actions.

   see https://developer.apple.com/reference/usernotifications/unusernotificationcenterdelegate/1649501-usernotificationcenter?language=objc

  **/

  // Skip this line if you have opted for auto-integrate. If you wish CleverTap to record the notification open and fire any deep links contained in the payload.
  //  [[CleverTap sharedInstance] handleNotificationWithData:response.notification.request.content.userInfo];

  completionHandler();
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity restorationHandler:(void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  [RNBranch continueUserActivity:userActivity];
  return YES;
}

/// This method controls whether the `concurrentRoot`feature of React18 is turned on or off.
///
/// @see: https://reactjs.org/blog/2022/03/29/react-v18.html
/// @note: This requires to be rendering on Fabric (i.e. on the New Architecture).
/// @return: `true` if the `concurrentRoot` feture is enabled. Otherwise, it returns `false`.
- (BOOL)concurrentRootEnabled
{
  // Switch this bool to turn on and off the concurrent root
  return true;
}
- (NSDictionary *)prepareInitialProps
{
  NSMutableDictionary *initProps = [NSMutableDictionary new];
#ifdef RCT_NEW_ARCH_ENABLED
  initProps[kRNConcurrentRoot] = @([self concurrentRootEnabled]);
#endif
  return initProps;
}


- (NSArray<id<RCTBridgeModule>> *)extraModulesForBridge:(RCTBridge *)bridge
{
  // If you'd like to export some custom RCTBridgeModules that are not Expo modules, add them here!
  return @[];
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [CodePush bundleURL];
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
