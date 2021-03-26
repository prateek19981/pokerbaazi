package com.baazigames.newpoker;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.util.Map;
import java.util.HashMap;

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
    return constants;
  }
}
