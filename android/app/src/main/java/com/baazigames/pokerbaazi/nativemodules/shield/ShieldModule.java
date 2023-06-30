package com.baazigames.pokerbaazi.nativemodules.shield;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import com.baazigames.pokerbaazi.BuildConfig;
import com.baazigames.pokerbaazi.utils.Logger;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.bridge.Callback;
import com.shield.android.Shield;
import com.shield.android.ShieldCallback;
import com.shield.android.ShieldException;

import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

public class ShieldModule extends ReactContextBaseJavaModule implements ShieldCallback<JSONObject> {

  private final ReactApplicationContext reactContext;

  ShieldModule(ReactApplicationContext context) {
    super(context);
    this.reactContext = context;
  }

  @NonNull
  @Override
  public String getName() {
    return "ShieldModule";
  }

  private boolean isShieldInitialized() {
    try {
      return Shield.getInstance() != null;
    } catch (IllegalStateException e) {
      Logger.i("ShieldModule","SHIELD_NOT_INITIALISED");
      return false;
    }
  }

  @ReactMethod
  public void initShield() {
    Logger.i("ShieldModule", "Initializing Shield");
    try {
      if (!isShieldInitialized()) {
        Shield shield = new Shield.Builder(
          Objects.requireNonNull(reactContext.getCurrentActivity()), BuildConfig.SHIELD_SITE_ID, BuildConfig.SHIELD_SECRET_KEY)
          .registerDeviceShieldCallback(this) // register callback
          .build();
        Shield.setSingletonInstance(shield);
      }
      Logger.i("ShieldModule", "Shield Initialized");
    } catch (IllegalStateException e) {
      Logger.i("ShieldModule - SHIELD_INIT_ERROR", e.getLocalizedMessage());
    }
  }

  @ReactMethod(isBlockingSynchronousMethod = true)
  public String getSessionId() {
    Logger.i("ShieldModule - getSessionId", "Getting session id");
    if(!isShieldInitialized()){
      initShield();
    }
    if (isShieldInitialized()) {
      return Shield.getInstance().getSessionId();
    }
    Logger.i("ShieldModule - getSessionId", "Shield Not Initialized", true);
    return "";
  }

  @ReactMethod
  public void sendAttributes(String screenName, ReadableMap json) {
    try {
      if (isShieldInitialized()) {
        HashMap<String,String> data = new HashMap<>();
        for (Map.Entry<String, Object> entry : json.toHashMap().entrySet()) {
          data.put(entry.getKey(), (String) entry.getValue());
        }
        Shield.getInstance().sendAttributes(screenName, data);
      } else {
        Logger.i("ShieldModule - sendAttributes", "Shield Not Initialized");
      }
    } catch (IllegalStateException e) {
      Logger.i("ShieldModule - sendAttributes", e.getLocalizedMessage());
    }
  }

  @ReactMethod
  public void getDeviceResult(Callback successCallback, Callback errorCallback) {
    try {
        if (isShieldInitialized()) {
            JSONObject deviceResult = Shield.getInstance().getLatestDeviceResult();
            if (deviceResult != null) {
              successCallback.invoke(deviceResult.toString());
            }
        }
    } catch(ShieldException error) {
        Logger.i("ShieldModule - getDeviceShieldScore - Unable to fetch Device Result", error.getLocalizedMessage());
        errorCallback.invoke(error);
    }
  }

  @Override
  public void onSuccess(@Nullable JSONObject jsonObject) {
    if (jsonObject != null) {
      reactContext
        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
        .emit("ShieldDeviceResultsSuccess", jsonObject.toString());
    }

  }

  @Override
  public void onFailure(@Nullable ShieldException e) {
    if (e != null) {
      reactContext
        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
        .emit("ShieldDeviceResultsFailure", e.getLocalizedMessage());
    }

  }

}
