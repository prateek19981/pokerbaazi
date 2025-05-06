import Foundation
import UIKit
import HPWebKit

@objc(HaptikChatBot)
class HaptikChatBotModule : NSObject {

  override init() {
    HPKit.sharedSDK.setup()
  }

  @objc
  func startChatGuest() -> Void {
    do{
//    let appDelegate = UIApplication.shared.delegate as? AppDelegate
//    let launchController = appDelegate?.reactNativeViewController
//    try HPKit.sharedSDK.loadGuestConversation(launchController: launchController!, customData: nil)
    } catch {
      // print("Haptik Error : \(error)")

    }
  }


  @objc
  func startChat(_ options: NSDictionary) -> Void {

    let authAttributes = HPAttributesBuilder.build { (builder) in
      builder.authCode = options["userName"] as? String
      builder.authID = options["uuid"] as? String
      builder.userName = options["userName"] as? String
      builder.email = options["email"] as? String
      builder.mobile = options["mobile"] as? String
      builder.signupType = (options["signupType"] as? String)!
    }

    var customData = [String : String]()
    customData["firstName"] = options["firstName"] as? String
    customData["lastName"] = options["lastName"] as? String
    customData["txn_id"] = options["txnId"] as? String
    customData["sub_type"] = options["subType"] as? String
    customData["amount"] = options["amount"] as? String
    customData["date"] = options["date"] as? String
    customData["balance"] = options["balance"] as? String
    customData["status"] = options["status"] as? String
    customData["is_fraud"] = options["is_fraud"] as? String
    customData["deposit_code"] = options["depositCode"] as? String

    let customSetting = HPCustomBuilder.build { (builder) in
      builder.noHeader = false
      builder.privacyPolicyUrl = (options["privacyPolicyUrl"] as? String)!
    }

    HPKit.sharedSDK.setCustomSettings(settings: customSetting)

    DispatchQueue.main.async {
      // Reset the auto-dismiss flag before launching the chat
      HaptikLauncherViewController.shouldAutoDismiss = false

      // Step 1: Create the launcher view controller which will act as the bridge to launch Haptik chat
      let haptikLauncherVC = HaptikLauncherViewController()

      // Step 2: Embed the launcher VC in a navigation controller with full-screen, no nav bar, and smooth transition
      let navController = UINavigationController(rootViewController: haptikLauncherVC)
      navController.setNavigationBarHidden(true, animated: false)
      navController.modalPresentationStyle = .pageSheet
      navController.modalTransitionStyle = .crossDissolve

      // Step 3: Get the root view controller to present our launcher VC
      if let windowScene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
        let root = windowScene.windows.first(where: { $0.isKeyWindow })?.rootViewController {
        // Step 4: Present the launcher VC
        root.present(navController, animated: false) {
          // Step 5: Launch the Haptik conversation from within the launcher VC
          do {
            try HPKit.sharedSDK.loadConversation(
              launchController: haptikLauncherVC,
              attributes: authAttributes,
              customData: customData
            )

            // Optional: Set launch message if provided
            if let message = options["launchMessage"] as? String, !message.isEmpty {
              HPKit.sharedSDK.setLaunchMessage(message: message, hidden: true)
            }

          } catch {
            print("❌ Failed to load chat: \(error)")
            navController.dismiss(animated: true, completion: nil)
          }
        }
      }
    }
  }

  @objc
  func logout() -> Void {
    HPKit.sharedSDK.logout()
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
