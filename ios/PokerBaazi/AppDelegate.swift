import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import FirebaseCore
import FirebaseMessaging
import UserNotifications
import FBSDKCoreKit
import RNBranch
import SDWebImageWebPCoder
import CleverTapSDK
import EXUpdates
import Plotline
import ExpoSplashScreen

@main
class AppDelegate: RCTAppDelegate, UNUserNotificationCenterDelegate {

  private var isDebug: Bool {
      #if DEBUG
          return true
      #else
          return false
      #endif
    }

  override func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
    self.moduleName = "PokerBaazi"
    self.dependencyProvider = RCTAppDependencyProvider()

    // You can add your custom initial props in the dictionary below.
    // They will be passed down to the ViewController used by React Native.
    self.initialProps = [:]

    // Register WebP format support
    SDImageCodersManager.shared.addCoder(SDImageWebPCoder.shared)

    AppController.initializeWithoutStarting()
    AppController.sharedInstance.start()


    // Clear keychain on first run in case of re-installation
    // -- NOTE --
    // WHY? - Firebase maintains user's session in iOS keychain. On iOS after uninstalling the app and then reinstalling, Firebase session is still maintained which is a security flaw since the keychain associated with app is still present.
    // HOW? - We detect if it is the first launch of the app and if it is, we delete all the keychains associated with that app
    if UserDefaults.standard.object(forKey: "FirstRun") == nil {
      UserDefaults.standard.setValue("NotFirstRun", forKey: "FirstRun")
      let secItemClasses: [CFTypeRef] = [
        kSecClassGenericPassword,
        kSecClassInternetPassword,
        kSecClassCertificate,
        kSecClassKey,
        kSecClassIdentity
      ]
      for itemClass in secItemClasses {
        SecItemDelete([kSecClass as String: itemClass] as CFDictionary)
      }
    }

    // Firebase
    if (FirebaseApp.app() == nil) {
      FirebaseApp.configure()
      application.registerForRemoteNotifications()
    }

    // FBSDK
    ApplicationDelegate.shared.application(application, didFinishLaunchingWithOptions: launchOptions)

    // UN Notification delegate
    UNUserNotificationCenter.current().delegate = self

    // CleverTap
    CleverTap.sharedInstance()?.suspendInAppNotifications()
    CleverTap.autoIntegrate()

    if (isDebug) {
      CleverTap.setDebugLevel(CleverTapLogLevel.debug.rawValue)
      RNBranch.enableLogging()
    } else {
      CleverTap.setDebugLevel(CleverTapLogLevel.off.rawValue)
    }

    // Branch
    RNBranch.initSession(launchOptions: launchOptions, isReferrable: true)

    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }

  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
    if isDebug {
      return RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: ".expo/.virtual-metro-entry")
    } else {
      return AppController.sharedInstance.launchAssetUrl()
    }
  }

  override func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey : Any] = [:]) -> Bool {
      if (url.scheme as NSString?)?.range(of: "plotline").location != NSNotFound {
          Plotline.initAlong(url)
          return true
      }
      RNBranch.application(app, open: url, options: options)
      RCTLinkingManager.application(app, open: url, options: options)
      return true
  }

  /** For iOS 10 and above - Background **/
  func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {

    /** For iOS 10 and above.
    Use this method to perform the tasks associated with your app’s custom actions. When the user responds to a notification, the system calls this method with the results. You use this method to perform the task associated with that action, if at all. At the end of your implementation, you must call the completionHandler block to let the system know that you are done processing the notification.
    You specify your app’s notification types and custom actions using UNNotificationCategory and UNNotificationAction objects. You create these objects at initialization time and register them with the user notification center. Even if you register custom actions, the action in the response parameter might indicate that the user dismissed the notification without performing any of your actions.
    If you do not implement this method, your app never responds to custom actions.
    see https://developer.apple.com/reference/usernotifications/unusernotificationcenterdelegate/1649501-usernotificationcenter?language=objc
    **/

      let urlStr = response.notification.request.content.userInfo["wzrk_dl"] as? String
      if (urlStr?.count ?? 0) != 0 {
          let url = URL(string: urlStr ?? "")
          if let url {
              Branch.getInstance().handleDeepLink(url, sceneIdentifier: nil)
          }
      } else {
        //  Skip this line if you have opted for auto-integrate. If you wish CleverTap to record the notification open and fire any deep links contained in the payload.
        CleverTap.sharedInstance()?.handleNotification(withData: response.notification.request.content.userInfo)
      }

      completionHandler()
  }

  override func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([any UIUserActivityRestoring]?) -> Void) -> Bool {
      RNBranch.continue(userActivity)
      RCTLinkingManager.application(application, continue: userActivity, restorationHandler: restorationHandler)
      return true
  }

  func didRegisterForRemoteNotificationsWithDeviceToken(deviceToken: Data) {
    Messaging.messaging().apnsToken = deviceToken
  }

  override func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
    Messaging.messaging().apnsToken = deviceToken
  }

  override func customize(_ rootView: RCTRootView!) {
    SplashScreenManager.shared.initWith(rootView)
  }

}
