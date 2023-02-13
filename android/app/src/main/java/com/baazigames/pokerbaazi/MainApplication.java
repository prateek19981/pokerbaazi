package com.baazigames.pokerbaazi;

import android.content.Context;
import android.content.res.Configuration;
import android.os.Bundle;
import android.os.Parcelable;
import android.util.Log;
import android.view.View;

import androidx.annotation.NonNull;
import androidx.multidex.MultiDexApplication;

import com.baazigames.pokerbaazi.nativemodules.appUtil.AppUtilPackage;
import com.baazigames.pokerbaazi.nativemodules.config.BuildConfigPackage;
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTNotificationPackage;
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTSaveNotification;
import com.baazigames.pokerbaazi.nativemodules.haptikChatbot.HaptikChatBotPackage;
import com.baazigames.pokerbaazi.nativemodules.shield.ShieldPackage;
import com.baazigames.pokerbaazi.nativemodules.truecaller.TruecallerAuthPackage;
import com.baazigames.pokerbaazi.nativemodules.utils.UtilsPackage;
import com.baazigames.pokerbaazi.newarchitecture.MainApplicationReactNativeHost;
import com.clevertap.android.sdk.ActivityLifecycleCallback;
import com.clevertap.android.sdk.CleverTapAPI;
import com.clevertap.android.sdk.pushnotification.CTPushNotificationListener;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.config.ReactFeatureFlags;
import com.facebook.react.modules.i18nmanager.I18nUtil;
import com.facebook.soloader.SoLoader;
import com.livefront.bridge.Bridge;
import com.livefront.bridge.SavedStateHandler;
import com.livefront.bridge.ViewSavedStateHandler;
import com.microsoft.codepush.react.CodePush;

import org.json.JSONObject;

import java.lang.reflect.InvocationTargetException;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.annotation.Nullable;

import expo.modules.ApplicationLifecycleDispatcher;
import expo.modules.ReactNativeHostWrapper;
import icepick.Icepick;
import io.branch.rnbranch.RNBranchModule;

public class MainApplication extends MultiDexApplication implements ReactApplication, CTPushNotificationListener {
  private final String TAG = "MainApplication";

  private final ReactNativeHost mReactNativeHost = new ReactNativeHostWrapper(
    this,
    new ReactNativeHost(this) {
      @Override
      public boolean getUseDeveloperSupport() {
        return BuildConfig.DEBUG;
      }

      @Override
      protected List<ReactPackage> getPackages() {
        List<ReactPackage> packages = new PackageList(this).getPackages();
        // Packages that cannot be auto-linked yet can be added manually here, for example:

        packages.add(new BuildConfigPackage());
        packages.add(new UtilsPackage());
        packages.add(new CTNotificationPackage());
        packages.add(new ShieldPackage());
        packages.add(new TruecallerAuthPackage());
        packages.add(new HaptikChatBotPackage());
        packages.add(new AppUtilPackage());

        return packages;
      }

      @Override
      protected String getJSMainModuleName() {
        return "index";
      }

      @Override
      protected @Nullable
      String getJSBundleFile() {
        return CodePush.getJSBundleFile();
      }

      @Override
      protected @Nullable
      String getBundleAssetName() {
        return super.getBundleAssetName();
      }

    }
  );

  private final ReactNativeHost mNewArchitectureNativeHost = new MainApplicationReactNativeHost(this);

  /**
   * Loads Flipper in React Native templates. Call this in the onCreate method with something like
   * initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
   *
   * @param context Application Context
   * @param reactInstanceManager React Instance Manager
   */
  private static void initializeFlipper(Context context, ReactInstanceManager reactInstanceManager) {
    if (BuildConfig.DEBUG) {
      try {
        /*
         We use reflection here to pick up the class that initializes Flipper,
        since Flipper library is not available in release mode
        */
        Class<?> aClass = Class.forName("com.baazigames.pokerbaazi.ReactNativeFlipper");
        aClass
            .getMethod("initializeFlipper", Context.class, ReactInstanceManager.class)
            .invoke(null, context, reactInstanceManager);
      } catch (ClassNotFoundException | NoSuchMethodException | IllegalAccessException | InvocationTargetException e) {
        e.printStackTrace();
      }
    }
  }

  @Override
  public ReactNativeHost getReactNativeHost() {
    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      return mNewArchitectureNativeHost;
    } else {
      return mReactNativeHost;
    }
  }

  public void initialiseBridge(){
    Bridge.initialize(
      getApplicationContext(),
      new SavedStateHandler() {
        @Override
        public void saveInstanceState(@NonNull Object target, @NonNull Bundle state) {
          Icepick.saveInstanceState(target, state);
        }

        @Override
        public void restoreInstanceState(@NonNull Object target, @Nullable Bundle state) {
          Icepick.restoreInstanceState(target, state);
        }
      },

      new ViewSavedStateHandler() {
        @NonNull
        @Override
        public <T extends View> Parcelable saveInstanceState(
          @NonNull T target,
          @Nullable Parcelable parentState) {
          return Icepick.saveInstanceState(target, parentState);
        }

        @Nullable
        @Override
        public <T extends View> Parcelable restoreInstanceState(
          @NonNull T target,
          @Nullable Parcelable state) {
          return Icepick.restoreInstanceState(target, state);
        }
      });
  }
  @Override
  public void onCreate() {
    ActivityLifecycleCallback.register(this);
    super.onCreate();
    // If you opted-in for the New Architecture, we enable the TurboModule system
    ReactFeatureFlags.useTurboModules = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
    SoLoader.init(this, /* native exo-package */ false);
    initializeFlipper(this, getReactNativeHost().getReactInstanceManager());

    CleverTapAPI clevertapInstance = CleverTapAPI.getDefaultInstance(this);
    if(clevertapInstance != null){
      clevertapInstance.suspendInAppNotifications();
      clevertapInstance.setCTPushNotificationListener(this);
      RNBranchModule.setRequestMetadata("$clevertap_attribution_id", clevertapInstance.getCleverTapID());
    }

    RNBranchModule.getAutoInstance(this);
    I18nUtil sharedI18nUtilInstance = I18nUtil.getInstance();
    sharedI18nUtilInstance.forceRTL(this, false);
    sharedI18nUtilInstance.allowRTL(this, false);
    ApplicationLifecycleDispatcher.onApplicationCreate(this);
    initialiseBridge();
  }

  @Override
  public void onConfigurationChanged(@NonNull Configuration newConfig) {
    super.onConfigurationChanged(newConfig);
    ApplicationLifecycleDispatcher.onConfigurationChanged(this, newConfig);
  }

  @Override
  public void onNotificationClickedPayloadReceived(HashMap<String, Object> payload) {
    CTSaveNotification notification = CTSaveNotification.getInstance();
    notification.setNotificationData(getWritableMapFromMap(payload));
  }

  private WritableMap getWritableMapFromMap(Map<String, ?> var1) {
    JSONObject extras = var1 != null ? new JSONObject(var1) : new JSONObject();
    WritableMap extrasParams = Arguments.createMap();
    Iterator<String> extrasKeys = extras.keys();
    while (extrasKeys.hasNext()) {
      String key = null;
      String value = null;
      try {
        key = extrasKeys.next();
        value = extras.get(key).toString();
      } catch (Throwable t) {
        Log.e(TAG, t.getLocalizedMessage());
      }

      if (key != null && value != null) {
        extrasParams.putString(key, value);
      }
    }
    return extrasParams;
  }
}
