#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <React/RCTLinkingManager.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.moduleName = @"PokerBaazi";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};

  // Register WebP format support
  [[SDImageCodersManager sharedManager] addCoder:[SDImageWebPCoder sharedCoder]];

  // Clear keychain on first run in case of re-installation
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
    [application registerForRemoteNotifications];
  }

  [[FBSDKApplicationDelegate sharedInstance] application:application didFinishLaunchingWithOptions:launchOptions];

  // Define UNUserNotificationCenter
  UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
  center.delegate = self.reactDelegate;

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

  self.reactNativeViewController = [self createRootViewController];

  UIView *rootView = [self createRootViewWithBridge:self.bridge moduleName:self.moduleName initProps:self.initialProps];

  [self setRootView:rootView toRootViewController:self.reactNativeViewController];
  //    Added to support haptik navigation
  UINavigationController *navigationController = [[UINavigationController alloc] initWithRootViewController:self.reactNativeViewController];
  navigationController.navigationBarHidden = true;
  self.window.rootViewController = navigationController;
  self.window.windowScene.delegate = self;
  [self.window makeKeyAndVisible];

  rootView.backgroundColor = [UIColor blackColor];
  // ⬅️ initialize the splash screen
  [RNBootSplash initWithStoryboard:@"PBSplashShahid" rootView: rootView];

  return YES;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}

- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [CodePush bundleURL];
#endif
}

- (BOOL) application:(UIApplication *)application openURL:(NSURL *)url sourceApplication:(NSString *)sourceApplication annotation:(id)annotation {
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

- (void)openURL:(NSURL*)url options:(NSDictionary<NSString *, id> *)options completionHandler:(void (^ __nullable)(BOOL success))completion {
  [[CleverTap sharedInstance] handleOpenURL:url sourceApplication:nil];
  if (completion) {
    completion(YES);
  }
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity restorationHandler:(void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  [RNBranch continueUserActivity:userActivity];
  return YES;
}

 - (void)customizeRootView:(RCTRootView *)rootView {
   // Add customization here
 }

- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken {
  [FIRMessaging messaging].APNSToken = deviceToken;
}
@end
