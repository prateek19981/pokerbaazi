package com.baazigames.newpoker.shield;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.shield.android.Shield;

public class ShieldModule extends ReactContextBaseJavaModule {

  private ReactApplicationContext reactContext;

  ShieldModule(ReactApplicationContext context) {
    super(context);
    this.reactContext = context;
  }

  @Override
  public String getName() {
    return "ShieldModule";
  }

  private boolean isShieldInitialized() {
    try {
      return Shield.getInstance() != null;
    } catch (IllegalStateException e) {
      return false;
    }
  }

  @ReactMethod(isBlockingSynchronousMethod = true)
  public String getSessionId() {
    if (isShieldInitialized()) {
      return Shield.getInstance().getSessionId();
    }
    return "";
  }

  @ReactMethod
  public void initShield(String siteID, String key) {
    try {
      if (!isShieldInitialized()) {
        Shield shield = new Shield.Builder(reactContext.getCurrentActivity(), siteID, key)
          .build();
        Shield.setSingletonInstance(shield);
      }
    } catch (IllegalStateException e) {
      // Log.d("ReactNative", e.getLocalizedMessage());
    }
  }

}
