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

      let appDelegate = UIApplication.shared.delegate as? AppDelegate
      let launchController = appDelegate?.reactNativeViewController
      try HPKit.sharedSDK.loadGuestConversation(launchController: launchController!, customData: nil)

    } catch {
      print("Haptik Error : \(error)")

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
      do{
        let appDelegate = UIApplication.shared.delegate as? AppDelegate
        let launchController = appDelegate?.reactNativeViewController
        try HPKit.sharedSDK.loadConversation(launchController: launchController!, attributes: authAttributes, customData: customData)
         if let launchMessage = options["launchMessage"] as? String, !launchMessage.isEmpty {
           HPKit.sharedSDK.setLaunchMessage(message: launchMessage, hidden: true)
         }
      } catch {
        print("Haptik Error : \(error)")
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
