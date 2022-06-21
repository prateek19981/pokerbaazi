package com.baazigames.pokerbaazi;

import androidx.multidex.MultiDexApplication;
import android.content.Context;
import android.util.Log;

import com.airbnb.android.react.lottie.LottiePackage;
import com.baazigames.newpoker.detector.DetectorPackage;
import com.baazigames.pokerbaazi.generated.BasePackageList;
import com.baazigames.pokerbaazi.nativemodules.config.BuildConfigPackage;
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTNotificationPackage;
import com.baazigames.pokerbaazi.nativemodules.ctnotification.CTSaveNotification;
import com.baazigames.pokerbaazi.nativemodules.shield.ShieldPackage;
import com.baazigames.pokerbaazi.nativemodules.utils.UtilsPackage;
import com.clevertap.android.sdk.ActivityLifecycleCallback;
import com.clevertap.android.sdk.CleverTapAPI;
import com.clevertap.android.sdk.pushnotification.CTPushNotificationListener;
import com.clevertap.react.CleverTapPackage;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.config.ReactFeatureFlags;
import com.facebook.react.modules.i18nmanager.I18nUtil;
import com.facebook.react.shell.MainReactPackage;
import com.facebook.soloader.SoLoader;
import com.baazigames.pokerbaazi.newarchitecture.MainApplicationReactNativeHost;
import com.rnfs.RNFSPackage;
import com.microsoft.codepush.react.CodePush;

import org.json.JSONObject;
import org.unimodules.adapters.react.ModuleRegistryAdapter;
import org.unimodules.adapters.react.ReactModuleRegistryProvider;

import java.lang.reflect.InvocationTargetException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.annotation.Nullable;

import io.branch.rnbranch.RNBranchModule;

public class MainApplication extends MultiDexApplication implements ReactApplication, CTPushNotificationListener {
  private final ReactModuleRegistryProvider mModuleRegistryProvider = new ReactModuleRegistryProvider(new BasePackageList().getPackageList(), null);
  private final String TAG = "MainApplication";

  private final ReactNativeHost mReactNativeHost =
      new ReactNativeHost(this) {
        @Override
        public boolean getUseDeveloperSupport() {
          return BuildConfig.DEBUG;
        }

        @Override
        protected List<ReactPackage> getPackages() {
          @SuppressWarnings("UnnecessaryLocalVariable")
          List<ReactPackage> packages = new PackageList(this).getPackages();
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // packages.add(new MyReactNativePackage());

          packages.add(new LottiePackage());
          packages.add(new BuildConfigPackage());
          packages.add(new UtilsPackage());
          packages.add(new DetectorPackage());
          packages.add(new CTNotificationPackage());
          packages.add(new ShieldPackage());
          // packages.add(new ModuleRegistryAdapter(mModuleRegistryProvider));
          // Add unimodules
          List<ReactPackage> unimodules = Arrays.asList(
            new ModuleRegistryAdapter(mModuleRegistryProvider)
          );
          packages.addAll(unimodules);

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
        protected @Nullable String getBundleAssetName() {
          return super.getBundleAssetName();
        }
      };

  private final ReactNativeHost mNewArchitectureNativeHost =
      new MainApplicationReactNativeHost(this);

  @Override
  public ReactNativeHost getReactNativeHost() {
    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      return mNewArchitectureNativeHost;
    } else {
      return mReactNativeHost;
    }
  }

  @Override
  public void onCreate() {
    ActivityLifecycleCallback.register(this);
    super.onCreate();
    // If you opted-in for the New Architecture, we enable the TurboModule system
    ReactFeatureFlags.useTurboModules = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
    SoLoader.init(this, /* native exo-package */ false);
    initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
    CleverTapAPI.getDefaultInstance(this).setCTPushNotificationListener(this);
    RNBranchModule.setRequestMetadata("$clevertap_attribution_id", CleverTapAPI.getDefaultInstance(this).getCleverTapID());
    RNBranchModule.getAutoInstance(this);
    I18nUtil sharedI18nUtilInstance = I18nUtil.getInstance();
    sharedI18nUtilInstance.forceRTL(this, false);
    sharedI18nUtilInstance.allowRTL(this, false);
  }

  protected List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
      new MainReactPackage(),
      new RNFSPackage(),
      new CleverTapPackage()
    );
  }

  /**
   * Loads Flipper in React Native templates. Call this in the onCreate method with something like
   * initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
   *
   * @param context
   * @param reactInstanceManager
   */
  private static void initializeFlipper(
      Context context, ReactInstanceManager reactInstanceManager) {
    if (BuildConfig.DEBUG) {
      try {
        /*
         We use reflection here to pick up the class that initializes Flipper,
        since Flipper library is not available in release mode
        */
        Class<?> aClass = Class.forName("com.pokerbaazi.ReactNativeFlipper");
        aClass
            .getMethod("initializeFlipper", Context.class, ReactInstanceManager.class)
            .invoke(null, context, reactInstanceManager);
      } catch (ClassNotFoundException e) {
        e.printStackTrace();
      } catch (NoSuchMethodException e) {
        e.printStackTrace();
      } catch (IllegalAccessException e) {
        e.printStackTrace();
      } catch (InvocationTargetException e) {
        e.printStackTrace();
      }
    }
  }

  @Override
  public void onNotificationClickedPayloadReceived(HashMap<String, Object> payload) {
    CTSaveNotification notification = CTSaveNotification.getInstance();
    notification.setNotificationData(getWritableMapFromMap(payload));
  }

  private WritableMap getWritableMapFromMap(Map<String, ? extends Object> var1) {
    JSONObject extras = var1 != null ? new JSONObject(var1) : new JSONObject();
    WritableMap extrasParams = Arguments.createMap();
    Iterator extrasKeys = extras.keys();
    while (extrasKeys.hasNext()) {
      String key = null;
      String value = null;
      try {
        key = extrasKeys.next().toString();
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
