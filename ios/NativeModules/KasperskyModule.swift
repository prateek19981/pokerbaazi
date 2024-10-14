import KfpMobileKit
import Foundation
import React

@objc(KasperskyModule)
class KasperskyModule: NSObject {
    private var kfpService: KfpService?
    private let kfpMobileKit = KfpMobileKit.shared

    @objc
    func activate(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {

        kfpMobileKit.activate { [weak self] activationResult in
            if let kfpService = self?.kfpMobileKit.getKfpServiceInstance() {
                // Set the KfpService instance
                self?.kfpService = kfpService
                print("Kaspersky: Activation successful, KfpService is initialized.")
                resolve(["success": true, "message": "Activation successful"])
            } else {
                print("Kaspersky: Activation unsuccessful, KfpService is not available.")
                reject("ACTIVATION_ERROR", "Activation successful, but KfpService is not available", nil)
            }
        }
    }

    @objc
    func checkIfActivated(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        let isActivated = kfpMobileKit.isActivated()
        print("Kaspersky: KFP is activated: \(isActivated)")

        if isActivated {
            let result: [String: Any] = ["success": true, "message": "KFP is activated"]
            resolve(result)
        } else {
            let result: [String: Any] = ["success": false, "message": "KFP is not activated"]
            resolve(result)
        }
    }
  
    @objc
    func getDeviceTag(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        if let deviceTagId = kfpMobileKit.getKfpServiceInstance()?.deviceTag {
            let result: [String: Any] = [
                "success": true,
                "message": "Device Tag retrieved successfully",
                "deviceTag": deviceTagId
            ]
            print("Kaspersky Device Tag ID: \(deviceTagId)")
            resolve(result) // Resolves promise with the deviceTagId
        } else {
            print("Kaspersky: Failed to retrieve Device Tag ID")
            reject("DEVICE_TAG_NOT_FOUND", "Device Tag ID not found", nil)
        }
    }

    @objc
    func analyzeEnvironment(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        // Ensure the KfpMobileKit is activated
        // Ensure the KfpService is available
        guard let kfpService = self.kfpService else {
            print("KfpService is not available: analyzeEnvironment event")
            reject("AnalyzeEnvironment event", "KfpService is not available", nil)
            return
        }

        guard kfpMobileKit.isActivated() else {
            print("KfpMobileKit is not activated: analyzeEnvironment event")
            reject("AnalyzeEnvironment event", "KfpMobileKit is not activated", nil)
            return
        }

        // Call analyzeEnvironment with the result callback
        kfpService.analyzeEnvironment { analyzeEnvironmentResult in
            // Since `analyzeEnvironmentResult` is not optional, directly resolve with result
            print("Kaspersky: Analyze Environment event succeeded with result: \(analyzeEnvironmentResult)")
            let result: [String: Any] = ["success": true, "message": "Environment analysis completed successfully"]
            resolve(result)
        }
    }

  @objc
  func sendLogin(_ userId: String, userName: String, resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {

        // Ensure KfpService is available
        guard let kfpService = self.kfpService else {
            print("KfpService is not available: sendLogin event")
            // Reject the promise if the service is not available
            reject("Send Login event", "KfpService is not available", nil)
            return
        }

        // Ensure KfpMobileKit is activated
        guard kfpMobileKit.isActivated() else {
            print("KfpMobileKit is not activated: sendLogin event")
            // Reject the promise if not activated
            reject("Send Login event", "KfpMobileKit is not activated", nil)
            return
        }

        // Call sendLogin with a result callback
        kfpService.sendLogin(userId: userId, userName: userName, result: .success) { loginResult in
            // Resolve the promise with the login result
            print("Kaspersky: Login event succeeded with result: \(loginResult)")
            let result: [String: Any] = ["success": true, "message": "Sent Login Event"]
            resolve(result)
        }
    }

    @objc
    func sendGeolocation(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        // Ensure KfpService is available
        guard let kfpService = self.kfpService else {
            print("KfpService is not available: sendGeolocation event")
            // Reject the promise if the service is not available
            reject("Send Geolocation event: ", "KfpService is not available", nil)
            return
        }

        // Ensure KfpMobileKit is activated
        guard kfpMobileKit.isActivated() else {
            print("KfpMobileKit is not activated: sendGeolocation event")
            // Reject the promise if not activated
            reject("Send Geolocation event: ", "KfpMobileKit is not activated", nil)
            return
        }
    
        // Call sendGeolocation with a result callback
        kfpService.sendGeolocation { geolocationResult in
            // Handle the geolocation result
            print("Kaspersky: Geolocation event succeeded with result: \(String(describing: geolocationResult))")
            let result: [String: Any] = ["success": true, "message": "Geolocation event sent"]
            resolve(result)
            // You can handle any additional logic based on the geolocation result here
        }
    }

    @objc
    func sendSessionId(_ sessionId: String, resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        // Ensure KfpService is available
        guard let kfpService = self.kfpService else {
            print("KfpService is not available: sendSessionId event")
            // Reject the promise if the service is not available
            reject("Session Id:", "KfpService is not available", nil)
            return
        }

        // Ensure KfpMobileKit is activated
        guard kfpMobileKit.isActivated() else {
            print("KfpMobileKit is not activated: sendSessionId event")
            // Reject the promise if not activated
            reject("Session Id:", "KfpMobileKit is not activated", nil)
            return
        }

        // Call sendSessionId with a promise
        kfpService.sendSessionId(sessionId: sessionId) { sessionIdResult in
            // Resolve the promise with the session ID result
            print("Kaspersky: SessionId event succeeded with result: \(sessionIdResult)")
            let result: [String: Any] = ["success": true, "message": "Session Id sent"]
            resolve(result)
        }
    }

    @objc
    func sendLogout(_ resolve: @escaping RCTPromiseResolveBlock, reject: @escaping RCTPromiseRejectBlock) {
        // Ensure KfpService is available
        guard let kfpService = self.kfpService else {
            print("KfpService is not available: sendLogout event")
            // Reject the promise if the service is not available
            reject("Logout Event: ", "KfpService is not available", nil)
            return
        }

        // Ensure KfpMobileKit is activated
        guard kfpMobileKit.isActivated() else {
            print("KfpMobileKit is not activated: sendLogout event")
            // Reject the promise if not activated
            reject("Logout Event: ", "KfpMobileKit is not activated", nil)
            return
        }

        // Call the logout method with a promise
        kfpService.sendLogout { logoutResult in
            // Handle successful logout result
            print("Kaspersky: Logout event succeeded with result: \(logoutResult)")
            let result: [String: Any] = ["success": true, "message": "Logout Event sent"]
            resolve(result) // Resolve the promise with the result
        }
    }

    @objc
    static func requiresMainQueueSetup() -> Bool {
      return true
    }
}
