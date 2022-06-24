package com.baazigames.pokerbaazi.nativemodules.detector

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule

class DetectorModule(val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext), ScreenshotDetectionListener {
  private val screenshotDetectorDelegate = ScreenshotDetectorDelegate(reactContext, this)
  override fun getName(): String {
    return "Detector"
  }

  @ReactMethod
  fun startScreenshotDetection() {
    screenshotDetectorDelegate.startScreenshotDetection()
  }

  @ReactMethod
  fun stopScreenshotDetection() {
    screenshotDetectorDelegate.stopScreenshotDetection()
  }

  override fun onScreenCaptured(path: String) {
    reactContext
      .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
      .emit("UIApplicationUserDidTakeScreenshotNotification", null)
  }

  override fun onScreenCapturedWithDeniedPermission() {
    // Todo: send user notification.
  }
}
