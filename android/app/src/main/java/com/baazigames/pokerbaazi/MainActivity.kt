package com.baazigames.pokerbaazi

import android.content.Intent
import android.content.res.Configuration
import android.os.Build
import android.os.Bundle
import android.os.Parcel
import android.os.Process
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import com.baazigames.pokerbaazi.utils.Logger
import com.clevertap.android.pushtemplates.PushTemplateNotificationHandler
import com.clevertap.android.sdk.CleverTapAPI
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.truecaller.android.sdk.oAuth.TcSdk
import com.zoontek.rnbootsplash.RNBootSplash
import expo.modules.ReactActivityDelegateWrapper
import io.branch.rnbranch.RNBranchModule
import kotlin.math.abs

class MainActivity : ReactActivity() {

  companion object {
    const val POKER_BAAZI_URL = "https://www.pokerbaazi.com/"
    const val POKER_BAAZI_HOST = "www.pokerbaazi.com"
  }

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "PokerBaazi"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate {
    return ReactActivityDelegateWrapper(this, DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled))
  }

  private fun clearIntent(intent: Intent?){
    if(intent != null && intent.data != null){
      val dataURI = intent.data
      // To show branch related logs
      // Log.d(TAG, "clearIntent: " + dataURI)
      // Log.d(TAG, "is full URL ")
      // Log.d(TAG, " is root domain " + dataURI.path)
      // Log.d(TAG, "onCreate: " + intent?.data)
      // Log.d(TAG, "onStart: called")
      // Log.d(TAG, "onStart: " + intent?.data)
      // Log.d(TAG, "onNewIntent: base called " + intent)
      // Log.d(TAG, "Ignoring URL: ${intent.data}")
      // Log.d(TAG, "onNewIntent: " + intent?.data)
      if(dataURI != null && dataURI.host == POKER_BAAZI_HOST){
        if(dataURI.path.isNullOrEmpty() || dataURI.path == "/"){
          setIntent(null)
        }
        else {
          // do nothing
        }
      }
      // Do nothing
    }
  }

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(null)
    val intent: Intent? = intent

    clearIntent(intent)

    when (BuildConfig.APP_TYPE) {
      "free" -> RNBootSplash.init(R.drawable.bootsplash_free, this)
      else -> RNBootSplash.init(R.drawable.bootsplash, this)
    }
    CleverTapAPI.setNotificationHandler(PushTemplateNotificationHandler())
    if (BuildConfig.BUILD_TYPE == "release") {
      CleverTapAPI.setDebugLevel(CleverTapAPI.LogLevel.OFF)
    } else {
      CleverTapAPI.setDebugLevel(CleverTapAPI.LogLevel.DEBUG)
    }
    hideNavigationBar()
    setupDisplay()
  }

  // Override onStart, onNewIntent:
  override fun onStart() {
    super.onStart()

    RNBranchModule.initSession(intent?.data, this)
  }

  override fun onNewIntent(intent: Intent?) {
    super.onNewIntent(intent)
    if (intent != null && intent.data?.toString() == POKER_BAAZI_URL) {
      return // Exit early without updating the intent
    }
    setIntent(intent)
    if (intent != null && intent.hasExtra("branch_force_new_session") && intent.getBooleanExtra("branch_force_new_session",false)) {
      RNBranchModule.reInitSession(this)
    }
  }

  override fun onDestroy() {
    super.onDestroy()
    TcSdk.clear()
    Process.killProcess(Process.myPid())
  }
  /*
  On Android, the current behavior of the hook is to provide us with the correct color scheme at launch time, but it doesn’t react to the updates.
  Adding below so that android can react to real time updates to app's color scheme (light or dark)
   */
  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    reactInstanceManager.onConfigurationChanged(this, newConfig)
  }

  override fun onSaveInstanceState(outState: Bundle) {
    try {
      super.onSaveInstanceState(outState)
      val parcel = Parcel.obtain()
      parcel.writeBundle(outState)
      val size: Int = parcel.dataSize()

      // This was determined by looking at Bugsnag errors like:
      // "java.lang.RuntimeException: android.os.TransactionTooLargeException: data parcel size 529044 bytes"
      //
      // There were no errors for parcels with size < 520000 and many
      // above. As such, we limit the parcel size to 500000 to have a bit
      // of leeway.
      val maximumParcelSize = 500000
      if (size > maximumParcelSize) {
        outState.clear()
      }
      parcel.recycle()
    } catch (e: Exception) {
      Logger.i("onSaveInstanceState", "TransactionTooLargeException - Handled")
      // Failed saves don't hurt anyone, so we just swallow the errors
      // Alternatively log a handled error
    }
  }

  @Suppress("DEPRECATION")
  private fun hideNavigationBar() {
    val decorView = window.decorView
    val flags = (
      View.SYSTEM_UI_FLAG_LAYOUT_STABLE
      or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
      or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
      or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
      or View.SYSTEM_UI_FLAG_FULLSCREEN
      or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
    )
    decorView.systemUiVisibility = flags
    decorView.setOnSystemUiVisibilityChangeListener { visibility: Int ->
      if (visibility and View.SYSTEM_UI_FLAG_FULLSCREEN == 0) {
        decorView.systemUiVisibility = flags
      }
    }
  }

  @Suppress("DEPRECATION")
  private fun setupDisplay() {
    // Enable cutout/notch mode
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
      val layoutParams = WindowManager.LayoutParams()
      layoutParams.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES

      // Setup screen refresh rate
      val displayModeId = getPreferredDisplayModeId()
      if (displayModeId != null) {
        layoutParams.preferredDisplayModeId = displayModeId
      }
      window.attributes = layoutParams
      window.addFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS)
      window.addFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION)
    }

  }
  private fun getPreferredDisplayModeId(): Int? {
    var displayModeId: Int? = null
    try {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        var refreshRateDiff = 100f
        val currentMode = display!!.mode
        Logger.d("getPreferredDisplayModeId currentMode", currentMode.toString())
        for (supportedMode in display!!.supportedModes) {
          Logger.d("getPreferredDisplayModeId supportedMode", supportedMode.toString())
          val currentRefreshRateDiff = abs((supportedMode.refreshRate - 60).toDouble()).toFloat()
          if (
            currentMode.physicalHeight == supportedMode.physicalHeight
            && currentMode.physicalWidth == supportedMode.physicalWidth
            && currentRefreshRateDiff < refreshRateDiff
          ) {
            refreshRateDiff = currentRefreshRateDiff
            displayModeId = supportedMode.modeId
          }
        }
      }
    } catch (exception: java.lang.Exception) {
      Logger.e("getPreferredDisplayModeId ERROR", exception.toString())
    }
    Logger.d("getPreferredDisplayModeId FINAL displayModeId", displayModeId.toString())
    return displayModeId
  }
}
