package com.baazigames.pokerbaazi;

import android.content.Intent;
import android.content.res.Configuration;
import android.os.Build;
import android.os.Bundle;
import android.os.Parcel;
import android.view.Display;
import android.view.View;
import android.view.WindowManager;

import androidx.annotation.NonNull;

import com.baazigames.pokerbaazi.nativemodules.appPerformance.AppPerformanceModule;
import com.baazigames.pokerbaazi.utils.Logger;
import com.clevertap.android.pushtemplates.PushTemplateNotificationHandler;
import com.clevertap.android.sdk.CleverTapAPI;
import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.ReactRootView;
import com.truecaller.android.sdk.oAuth.TcSdk;
import com.zoontek.rnbootsplash.RNBootSplash;

import expo.modules.ReactActivityDelegateWrapper;
import io.branch.rnbranch.RNBranchModule;

public class MainActivity extends ReactActivity {

  /**
   * Returns the name of the main component registered from JavaScript.
   * This is used to schedule rendering of the component.
   */
  @Override
  protected String getMainComponentName() {
      return "PokerBaazi";
  }

  /**
  * Returns the instance of the {@link ReactActivityDelegate}. There the RootView is created and
  * you can specify the renderer you wish to use - the new renderer (Fabric) or the old renderer
  * (Paper).
  */
  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new ReactActivityDelegateWrapper(
      this,
      new ReactActivityDelegate(this, getMainComponentName()) {
        @Override
        protected ReactRootView createRootView() {
          ReactRootView reactRootView = new ReactRootView(getContext());
          // If you opted-in for the New Architecture, we enable the Fabric Renderer.
          reactRootView.setIsFabric(BuildConfig.IS_NEW_ARCHITECTURE_ENABLED);
          return reactRootView;
        }
      });
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(null);
    AppPerformanceModule.startSplashTrace();
    switch (BuildConfig.APP_TYPE) {

      case "free" :
        RNBootSplash.init(R.drawable.bootsplash_free, MainActivity.this);
        break;

      case "school" :
        RNBootSplash.init(R.drawable.bootsplash_school, MainActivity.this);
        break;

      default:
        RNBootSplash.init(R.drawable.bootsplash, MainActivity.this);

    }

    CleverTapAPI.setNotificationHandler(new PushTemplateNotificationHandler());
    if (BuildConfig.BUILD_TYPE.equals("release")) {
      CleverTapAPI.setDebugLevel(CleverTapAPI.LogLevel.OFF);
    } else {
      CleverTapAPI.setDebugLevel(CleverTapAPI.LogLevel.DEBUG);
    }
    hideNavigationBar();
    setupDisplay();
  }

  // Override onStart, onNewIntent:
  @Override
  protected void onStart() {
    super.onStart();
    RNBranchModule.initSession(getIntent().getData(), this);
  }

  @Override
  public void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    this.setIntent(intent);
    RNBranchModule.reInitSession(this);
  }

  @Override
  protected void onDestroy() {
    super.onDestroy();
    TcSdk.clear();
    android.os.Process.killProcess(android.os.Process.myPid());
  }

  /*
  On Android, the current behavior of the hook is to provide us with the correct color scheme at launch time, but it doesn’t react to the updates.
  Adding below so that android can react to real time updates to app's color scheme (light or dark)
   */
  @Override
  public void onConfigurationChanged(@NonNull Configuration newConfig) {
    super.onConfigurationChanged(newConfig);
    getReactInstanceManager().onConfigurationChanged(this,newConfig);
  }

  @Override
  protected void onSaveInstanceState(@NonNull Bundle outState) {
    try {
      super.onSaveInstanceState(outState);
      Parcel parcel = Parcel.obtain();
      int size;

      parcel.writeBundle(outState);
      size = parcel.dataSize();

      // This was determined by looking at Bugsnag errors like:
      // "java.lang.RuntimeException: android.os.TransactionTooLargeException: data parcel size 529044 bytes"
      //
      // There were no errors for parcels with size < 520000 and many
      // above. As such, we limit the parcel size to 500000 to have a bit
      // of leeway.
      int maximumParcelSize = 500000;
      if (size > maximumParcelSize) {
        outState.clear();
      }

      parcel.recycle();
    } catch (Exception e) {
      Logger.i("onSaveInstanceState","TransactionTooLargeException - Handled");
      // Failed saves don't hurt anyone, so we just swallow the errors
      // Alternatively log a handled error
    }
  }

  public void hideNavigationBar() {
    View decorView = getWindow().getDecorView();

    final int flags = View.SYSTEM_UI_FLAG_LAYOUT_STABLE
          | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
      | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
      | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY;
    decorView.setSystemUiVisibility(flags);

    decorView.setOnSystemUiVisibilityChangeListener(visibility -> {
      if((visibility & View.SYSTEM_UI_FLAG_FULLSCREEN) == 0)
      {
        decorView.setSystemUiVisibility(flags);
      }
    });
  }

  private void setupDisplay() {
    // Enable cutout/notch mode
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
      WindowManager.LayoutParams layoutParams = new WindowManager.LayoutParams();
      layoutParams.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;

      // Setup screen refresh rate
      Integer displayModeId = getPreferredDisplayModeId();
      if(displayModeId != null) {
        layoutParams.preferredDisplayModeId = displayModeId;
      }

      getWindow().setAttributes(layoutParams);
      getWindow().addFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS);
      getWindow().addFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION);
    }
  }

  private Integer getPreferredDisplayModeId() {
    Integer displayModeId = null;
    try {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        float refreshRateDiff = 100F;
        Display.Mode currentMode = getDisplay().getMode();
        Logger.d("getPreferredDisplayModeId currentMode", currentMode.toString());
        for (Display.Mode supportedMode : getDisplay().getSupportedModes()) {
          Logger.d("getPreferredDisplayModeId supportedMode", supportedMode.toString());
          float currentRefreshRateDiff = Math.abs(supportedMode.getRefreshRate() - 60);
          if (
              currentMode.getPhysicalHeight() == supportedMode.getPhysicalHeight() &&
              currentMode.getPhysicalWidth() == supportedMode.getPhysicalWidth() &&
              currentRefreshRateDiff < refreshRateDiff
          ) {
            refreshRateDiff = currentRefreshRateDiff;
            displayModeId = supportedMode.getModeId();
          }
        }
      }
    } catch (Exception e) {
      Logger.e("getPreferredDisplayModeId ERROR", String.valueOf(e));
    }
    Logger.d("getPreferredDisplayModeId FINAL displayModeId", String.valueOf(displayModeId));
    return displayModeId;
  }

  public static class MainActivityDelegate extends ReactActivityDelegate {
    public MainActivityDelegate(ReactActivity activity, String mainComponentName) {
      super(activity, mainComponentName);
    }

    @Override
    protected ReactRootView createRootView() {
      ReactRootView reactRootView = new ReactRootView(getContext());
      // If you opted-in for the New Architecture, we enable the Fabric Renderer.
      reactRootView.setIsFabric(BuildConfig.IS_NEW_ARCHITECTURE_ENABLED);
      return reactRootView;
    }

    @Override
    protected boolean isConcurrentRootEnabled() {
      // If you opted-in for the New Architecture, we enable Concurrent Root (i.e. React 18).
      // More on this on https://reactjs.org/blog/2022/03/29/react-v18.html
      return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
    }
  }

}
