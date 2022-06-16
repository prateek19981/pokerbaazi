package com.baazigames.newpoker;

import androidx.multidex.MultiDexApplication;
import android.content.Context;

import android.util.Log;
import com.airbnb.android.react.lottie.LottiePackage;
import com.baazigames.newpoker.config.BuildConfigPackage;
import com.baazigames.newpoker.generated.BasePackageList;
import com.baazigames.newpoker.detector.DetectorPackage;
import com.baazigames.newpoker.haptikChatbot.HaptikChatbotPackage;
import com.baazigames.newpoker.shield.ShieldPackage;
import com.baazigames.newpoker.utils.UtilsPackage;
import com.baazigames.newpoker.ctnotification.CTNotificationPackage;
import com.baazigames.newpoker.ctnotification.CTSaveNotification;
import com.clevertap.android.sdk.pushnotification.CTPushNotificationListener;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.WritableMap;
import com.clevertap.android.sdk.CleverTapAPI;
import com.clevertap.react.CleverTapPackage;
import com.clevertap.android.sdk.ActivityLifecycleCallback;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.modules.i18nmanager.I18nUtil;
import com.facebook.react.shell.MainReactPackage;
import com.facebook.soloader.SoLoader;
import com.microsoft.codepush.react.CodePush;
import com.rnfs.RNFSPackage;
import com.baazigames.newpoker.truecaller.TruecallerAuthPackage;

import org.unimodules.adapters.react.ModuleRegistryAdapter;
import org.unimodules.adapters.react.ReactModuleRegistryProvider;

import java.lang.reflect.InvocationTargetException;
import java.util.Arrays;
import java.util.List;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import org.json.JSONObject;
import javax.annotation.Nullable;

import ai.haptik.android.wrapper.sdk.HaptikSDK;
import ai.haptik.android.wrapper.sdk.model.InitData;
import io.branch.rnbranch.RNBranchModule;

public class MainApplication extends MultiDexApplication implements ReactApplication, CTPushNotificationListener {
  private final ReactModuleRegistryProvider mModuleRegistryProvider = new ReactModuleRegistryProvider(new BasePackageList().getPackageList(), null);
  private final String TAG = "MainApplication";

  private final ReactNativeHost mReactNativeHost = new ReactNativeHost(this) {
    @Override
    public boolean getUseDeveloperSupport() {
      return BuildConfig.DEBUG;
    }

    @Override
    protected List<ReactPackage> getPackages() {
      List<ReactPackage> packages = new PackageList(this).getPackages();

      packages.add(new LottiePackage());
      packages.add(new BuildConfigPackage());
      packages.add(new UtilsPackage());
      packages.add(new DetectorPackage());
      packages.add(new CTNotificationPackage());
      packages.add(new ShieldPackage());
      packages.add(new TruecallerAuthPackage());
      packages.add(new HaptikChatbotPackage());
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
    protected @Nullable String getJSBundleFile() {
      return CodePush.getJSBundleFile();
    }

    @Override
    protected @Nullable String getBundleAssetName() {
        return super.getBundleAssetName();
    }
  };

  @Override
  public ReactNativeHost getReactNativeHost() {
    return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    ActivityLifecycleCallback.register(this);
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);
    CleverTapAPI.getDefaultInstance(this).setCTPushNotificationListener(this);
    RNBranchModule.setRequestMetadata("$clevertap_attribution_id", CleverTapAPI.getDefaultInstance(this).getCleverTapID());
    RNBranchModule.getAutoInstance(this);
    I18nUtil sharedI18nUtilInstance = I18nUtil.getInstance();
    sharedI18nUtilInstance.forceRTL(this, false);
    sharedI18nUtilInstance.allowRTL(this, false);
    InitData initData = new InitData();
    initData.setPrimaryColor("#041B67");
    initData.setComposerPlaceholder("Type Message....");
    initData.setNoHeader(false);
    initData.setInitializeLanguage("en");
    HaptikSDK.INSTANCE.init(this, initData);
  }

  protected List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
        new MainReactPackage(),
        new RNFSPackage(),
        new CleverTapPackage()
    );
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
