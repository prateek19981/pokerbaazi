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
    
    AppController.initializeWithoutStarting()
    AppController.sharedInstance.start()
    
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
    if FirebaseApp.app() == nil {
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
    CleverTap.setDebugLevel(
      isDebug ? CleverTapLogLevel.debug.rawValue : CleverTapLogLevel.off.rawValue
    )
    RNBranch.enableLogging()
    RNBranch.initSession(launchOptions: launchOptions, isReferrable: true)
    
 
    // You can add your custom initial props in the dictionary below.
    // They will be passed down to the ViewController used by React Native.
    self.initialProps = [:]
 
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
}
