package com.baazigames.pokerbaazi.nativemodules.config;

import androidx.annotation.NonNull;

import com.baazigames.pokerbaazi.BuildConfig;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;

import java.util.HashMap;
import java.util.Map;

public class BuildConfigModule extends ReactContextBaseJavaModule {

  BuildConfigModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "BuildConfig";
  }

  @Override
  public Map<String, Object> getConstants() {
    final Map<String, Object> constants = new HashMap<>();
    constants.put("MODE", BuildConfig.MODE);
    constants.put("BUILD_TYPE", BuildConfig.BUILD_TYPE);
    constants.put("VERSION_NAME", BuildConfig.VERSION_NAME);
    constants.put("APP_TYPE", BuildConfig.APP_TYPE);
    constants.put("PUSHER_APP_KEY", BuildConfig.PUSHER_APP_KEY);
    constants.put("RAZORPAY_KEY", BuildConfig.RAZORPAY_KEY);
    constants.put("PLOTLINE_API_KEY", BuildConfig.PLOTLINE_API_KEY);
    constants.put("SHIELD_SITE_ID", BuildConfig.SHIELD_SITE_ID);
    constants.put("SHIELD_SECRET_KEY", BuildConfig.SHIELD_SECRET_KEY);
    constants.put("DATADOG_APPLICATION_ID", BuildConfig.DATADOG_APPLICATION_ID);
    constants.put("DATADOG_CLIENT_TOKEN", BuildConfig.DATADOG_CLIENT_TOKEN);
    return constants;
  }
}
