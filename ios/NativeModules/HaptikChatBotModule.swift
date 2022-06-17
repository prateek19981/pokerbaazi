import Foundation
import UIKit
import HPWebKit

@objc(HaptikChatBot)
class HaptikChatBotModule : NSObject {

  @objc
  func startChatGuest() -> Void {
    do{

      let rootViewController = UIApplication.shared.delegate?.window??.rootViewController
      try HPKit.sharedSDK.loadGuestConversation(launchController: rootViewController!, customData: nil)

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
    
    let customSetting = HPCustomBuilder.build { (builder) in
      builder.noHeader = true
    }

    HPKit.sharedSDK.setCustomSettings(settings: customSetting)
    
    DispatchQueue.main.async {
      do{
        let appDelegate = UIApplication.shared.delegate as? AppDelegate
        let launchController = appDelegate?.reactNativeViewController
//        let navigationController = UINavigationController(rootViewController: launchController!)
//        UINavigationController * navigationController = [[UINavigationController alloc] initWithRootViewController:launchController];
        try HPKit.sharedSDK.loadConversation(launchController: launchController!, attributes: authAttributes, customData: nil)
        
      } catch {
        print("Haptik Error : \(error)")
      }
    }
  }
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
