package com.baazigames.pokerbaazi.nativemodules.haptikChatbot;

import androidx.annotation.NonNull;

import ai.haptik.android.wrapper.sdk.model.SignupData;
import ai.haptik.android.wrapper.sdk.HaptikSDK;

import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReadableMap;

public class HaptikChatBotModule extends ReactContextBaseJavaModule {
  public ReactApplicationContext reactContext;

  HaptikChatBotModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
  }

  @ReactMethod
  public void startChat(ReadableMap options) {
    SignupData signupData = new SignupData();

    String uuid = options.getString("uuid");
    String userName = options.getString("userName");
    String mobile = options.getString("mobile");
    String signupType = options.getString("signupType");

    signupData.setAuthId(uuid != null ? uuid : "");
    signupData.setAuthCode(userName!= null ? userName : "");
    signupData.setUserName(userName!= null ? userName : "");
    signupData.setMobileNo(mobile!= null ? mobile : "");
    signupData.setSignupType(signupType!= null ? signupType : "");

    HaptikSDK.INSTANCE.loadConversation(signupData, response -> null);
  }

  @ReactMethod
  public void startChatGuest() {
    HaptikSDK.INSTANCE.loadGuestConversation(response -> null);
  }

  @ReactMethod
  public void logout(){
    HaptikSDK.INSTANCE.logout(reactContext);
  }

  @NonNull
  @Override
  public String getName(){
    return "HaptikChatBot";
  }
}
