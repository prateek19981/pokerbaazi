package com.baazigames.pokerbaazi
import expo.modules.ReactNativeHostWrapper

import android.content.res.Configuration
import android.util.Log
import androidx.multidex.MultiDexApplication
import com.baazigames.pokerbaazi.nativemodules.appPerformance.AppPerformanceModule
import com.baazigames.pokerbaazi.nativemodules.appPerformance.AppPerformancePackage
import com.baazigames.pokerbaazi.nativemodules.appUtil.AppUtilPackage
import com.baazigames.pokerbaazi.nativemodules.config.BuildConfigPackage
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTNotificationPackage
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTSaveNotification
import com.baazigames.pokerbaazi.nativemodules.dynamicIcon.RNChangeIconPackage
import com.baazigames.pokerbaazi.nativemodules.haptikChatbot.HaptikChatBotPackage
import com.baazigames.pokerbaazi.nativemodules.truecaller.TrueCallerAuthPackage
import com.baazigames.pokerbaazi.nativemodules.kaspersky.KasperskyPackage
import com.baazigames.pokerbaazi.nativemodules.utils.UtilsPackage
import com.clevertap.android.sdk.ActivityLifecycleCallback
import com.clevertap.android.sdk.CleverTapAPI
import com.clevertap.android.sdk.pushnotification.CTPushNotificationListener
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableMap
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.load
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.facebook.react.defaults.DefaultReactNativeHost
import com.facebook.react.modules.i18nmanager.I18nUtil
import com.facebook.soloader.SoLoader
import expo.modules.ApplicationLifecycleDispatcher
import io.branch.rnbranch.RNBranchModule
import org.json.JSONObject


class MainApplication : MultiDexApplication(), ReactApplication, CTPushNotificationListener {
  private val TAG = "MainApplication"

  override val reactNativeHost: ReactNativeHost =
    ReactNativeHostWrapper(this, object : DefaultReactNativeHost(this) {
      override fun getPackages(): List<ReactPackage> {
        // Packages that cannot be auto-linked yet can be added manually here, for example:
        val packages = PackageList(this).packages
        packages.add(BuildConfigPackage())
        packages.add(UtilsPackage())
        packages.add(CTNotificationPackage())
        packages.add(TrueCallerAuthPackage())
        packages.add(HaptikChatBotPackage())
        packages.add(AppUtilPackage())
        packages.add(AppPerformancePackage())
        packages.add(KasperskyPackage())
        packages.add(RNChangeIconPackage(packageName))

        return packages
      }

      override fun getJSMainModuleName(): String = "index"

      override fun getUseDeveloperSupport(): Boolean = BuildConfig.DEBUG


      override val isNewArchEnabled: Boolean = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED
      override val isHermesEnabled: Boolean = BuildConfig.IS_HERMES_ENABLED
    })

  override val reactHost: ReactHost
    get() = getDefaultReactHost(applicationContext, reactNativeHost)

  override fun onCreate() {
    // To enable branch logging uncomment this
    // RNBranchModule.enableLogging();

    ActivityLifecycleCallback.register(this)
    super.onCreate()
    AppPerformanceModule.startAppLoadTrace()
    SoLoader.init(this, false)
    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      // If you opted-in for the New Architecture, we load the native entry point for this app.
      load()
    }

    val clevertapInstance = CleverTapAPI.getDefaultInstance(this)
    if (clevertapInstance != null) {
      clevertapInstance.suspendInAppNotifications()
      clevertapInstance.ctPushNotificationListener = this
      RNBranchModule.setRequestMetadata("\$clevertap_attribution_id", clevertapInstance.cleverTapID)
    }

    RNBranchModule.getAutoInstance(this)
    val sharedI18nUtilInstance = I18nUtil.getInstance()
    sharedI18nUtilInstance.forceRTL(this, false)
    sharedI18nUtilInstance.allowRTL(this, false)
    ApplicationLifecycleDispatcher.onApplicationCreate(this)

  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    ApplicationLifecycleDispatcher.onConfigurationChanged(this, newConfig)
  }

  override fun onNotificationClickedPayloadReceived(payload: HashMap<String?, Any?>?) {
    val notification = CTSaveNotification.getInstance()
    notification.notificationData = getWritableMapFromMap(payload)
  }

  private fun getWritableMapFromMap(map: Map<String?, *>?): WritableMap? {
    val extras = if (map != null) JSONObject(map) else JSONObject()
    val extrasParams = Arguments.createMap()
    val extrasKeys = extras.keys()
    while (extrasKeys.hasNext()) {
      var key: String? = null
      var value: String? = null
      try {
        key = extrasKeys.next()
        value = extras[key.toString()].toString()
      } catch (t: Throwable) {
        t.localizedMessage?.let { Log.e(TAG, it) }
      }
      if (key != null && value != null) {
        extrasParams.putString(key, value)
      }
    }
    return extrasParams
  }
}
