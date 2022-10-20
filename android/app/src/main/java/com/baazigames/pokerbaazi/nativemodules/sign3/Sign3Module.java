package com.baazigames.pokerbaazi.nativemodules.sign3;

import androidx.annotation.NonNull;

import com.baazigames.pokerbaazi.BuildConfig;
import com.baazigames.pokerbaazi.utils.Logger;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeMap;
import com.sign3.intelligence.Options;
import com.sign3.intelligence.Sign3Intelligence;
import com.sign3.intelligence.UpdateOptions;

import java.util.UUID;

import kotlin.Unit;

public class Sign3Module extends ReactContextBaseJavaModule {

  private final ReactApplicationContext reactContext;
  private String sessionId;
  private static final int ENV = "prod".equals(BuildConfig.MODE) ? Options.ENV_PROD : Options.ENV_DEV;

  Sign3Module(ReactApplicationContext context) {
    super(context);
    this.reactContext = context;
    this.sessionId = "";
  }

  @NonNull
  @Override
  public String getName() {
    return "Sign3Module";
  }

  @ReactMethod
  public void initSign3() {
    Logger.i("Sign3Module", "initSign3");
    this.sessionId = UUID.randomUUID().toString();
    Logger.i("Sign3Module sessionId", this.sessionId);
    Options options = new Options.Builder()
      .setClientId(BuildConfig.SIGN3_CLIENT_ID)
      .setClientSecret(BuildConfig.SIGN3_CLIENT_SECRET)
      .setEnvironment(ENV) // Options.ENV_PROD for production
      .setSessionId(this.sessionId) // set uuid as a session id to reference the result in future
      .build();
    Sign3Intelligence.getInstance(this.reactContext).initAsync(options);
  }

  @ReactMethod
  public void updateOptions(String userId, String sessionId) {
    Logger.i("Sign3Module updateOptions userId", userId);
    Logger.i("Sign3Module updateOptions sessionId", sessionId);
    UpdateOptions updateOptions = new UpdateOptions.Builder()
      .setUserId(userId) // set user id here, you can reference the result in future
      .setSessionId(sessionId) // you can update session id anytime in the flow
      .build();
    Sign3Intelligence.getInstance(this.reactContext).updateOptions(updateOptions);
    this.sessionId = sessionId;
  }

  @ReactMethod
  public void fetchDeviceIntelligence(Promise promise) {
    Logger.i("Sign3Module", "fetchDeviceIntelligence");
    WritableMap deviceIntelligence = new WritableNativeMap();
    Sign3Intelligence.getInstance(this.reactContext).getIntelligence((intelligenceResponse, intelligenceError) -> {
      if (intelligenceResponse != null) {
        Logger.i("Sign3Module", intelligenceResponse.toString());
        deviceIntelligence.putBoolean("success", true);
        deviceIntelligence.putString("requestId", intelligenceResponse.getRequestId());
        deviceIntelligence.putString("sessionId", this.sessionId);
        deviceIntelligence.putString("deviceId", intelligenceResponse.getDeviceId());
        deviceIntelligence.putString("ipAddress", intelligenceResponse.getIp());
        deviceIntelligence.putString("ipLocationCity", intelligenceResponse.getIpLocationCity());
        deviceIntelligence.putString("ipLocationCountry", intelligenceResponse.getIpLocationCountry());
        deviceIntelligence.putString("ipLocationLatitude", intelligenceResponse.getIpLocationLatitude());
        deviceIntelligence.putString("ipLocationLongitude", intelligenceResponse.getIpLocationLongitude());
        deviceIntelligence.putString("ipLocationRegion", intelligenceResponse.getIpLocationRegion());
        deviceIntelligence.putString("ipNetworkType", intelligenceResponse.getIpNetworkType());
        deviceIntelligence.putString("ipRiskScore", intelligenceResponse.getIpRiskScore());
        deviceIntelligence.putString("getRiskScore", intelligenceResponse.getRiskScore());
        deviceIntelligence.putBoolean("isRemoteAccess", intelligenceResponse.getRemoteAccess());
        deviceIntelligence.putBoolean("isCloned", intelligenceResponse.getCloned());
        deviceIntelligence.putBoolean("isEmulator", intelligenceResponse.getEmulator());
        deviceIntelligence.putBoolean("isGeoSpoofed", intelligenceResponse.getGeoSpoofed());
        deviceIntelligence.putBoolean("isNewDevice", intelligenceResponse.getNewDevice());
        deviceIntelligence.putBoolean("isProxy", intelligenceResponse.getProxy());
        deviceIntelligence.putBoolean("isRooted", intelligenceResponse.getRooted());
        deviceIntelligence.putBoolean("isVpn", intelligenceResponse.getVpn());
        // successfully received intelligence response from sign3
      } else {
        Logger.i("Sign3Module", intelligenceError.toString());
        deviceIntelligence.putBoolean("success", false);
        deviceIntelligence.putString("error", intelligenceError.getErrorMessage());
        deviceIntelligence.putString("requestId", intelligenceError.getRequestId());
        deviceIntelligence.putString("sessionId", this.sessionId);
        // sign3 intelligence failed, handle error received
      }
      promise.resolve(deviceIntelligence);
      return Unit.INSTANCE;
    });
  }

}
