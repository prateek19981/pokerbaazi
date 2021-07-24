package com.baazigames.newpoker.config;

import com.baazigames.newpoker.BuildConfig;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;

import java.util.HashMap;
import java.util.Map;

public class BuildConfigModule extends ReactContextBaseJavaModule {
  private static ReactApplicationContext reactContext;

  BuildConfigModule(ReactApplicationContext context) {
    super(context);
    reactContext = context;
  }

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
    return constants;
  }
}
