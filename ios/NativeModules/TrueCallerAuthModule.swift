import Foundation

@objc(TrueCallerAuthModule)
class TrueCallerAuthModule : NSObject {

  func isSDKUsable(_ resolve:RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    resolve(false)
  }


  func authenticate(_ resolve:RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
    resolve(false)
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
