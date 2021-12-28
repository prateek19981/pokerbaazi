package com.baazigames.newpoker.shield;

import android.util.Log;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.shield.android.Shield;

import java.util.HashMap;
import java.util.Map;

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
       Log.d("SHIELD initShield ERROR", e.getLocalizedMessage());
    }
  }

  @ReactMethod
  public void sendAttributes(String screenName, ReadableMap json) {
    try {
      if (isShieldInitialized()) {
        HashMap<String,String> data =new HashMap<String,String>();
        for (Map.Entry<String, Object> entry : json.toHashMap().entrySet()) {
          data.put(entry.getKey(), (String) entry.getValue());
        }
        Shield.getInstance().sendAttributes(screenName, data);
      } else {
         Log.e("Shield sendAttributes", "Shield Not Initialized");
      }
    } catch (IllegalStateException e) {
      Log.e("Shield sendAttributes", e.toString());
    }
  }

}
