package com.baazigames.newpoker.shield;

import android.util.Log;

import androidx.annotation.Nullable;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.shield.android.Shield;
import com.shield.android.ShieldCallback;
import com.shield.android.ShieldException;

import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

public class ShieldModule extends ReactContextBaseJavaModule implements ShieldCallback<JSONObject> {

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
          .registerDeviceShieldCallback(this) // register callback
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

  @Override
  public void onSuccess(@Nullable JSONObject jsonObject) {
    if (jsonObject != null) {
      Log.e("SHIELD DEVICE_RESULTS SUCCESS", jsonObject.toString());
      reactContext
        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
        .emit("ShieldDeviceResultsSuccess", jsonObject.toString());
    }

  }

  @Override
  public void onFailure(@Nullable ShieldException e) {
    if (e != null) {
      Log.e("SHIELD DEVICE_RESULTS FAILURE", e.toString());
      reactContext
        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
        .emit("ShieldDeviceResultsFailure", e.getLocalizedMessage());
    }

  }

}
