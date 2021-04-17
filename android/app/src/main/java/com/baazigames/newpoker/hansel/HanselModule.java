package com.baazigames.newpoker.hansel;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;

import io.hansel.ujmtracker.HanselTracker;

public class HanselModule extends ReactContextBaseJavaModule {

  HanselModule(ReactApplicationContext context) {
    super(context);
  }

  @Override
  public String getName() {
    return "Hansel";
  }

  @ReactMethod
  public void logEvent(String eventName, String vendorName, ReadableMap hanselProperties) {
    HanselTracker.logEvent(eventName, vendorName, hanselProperties.toHashMap());
  }
}
