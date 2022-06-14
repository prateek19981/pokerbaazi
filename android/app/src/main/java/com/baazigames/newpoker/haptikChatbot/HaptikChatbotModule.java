package com.baazigames.newpoker.haptikChatbot;

import ai.haptik.android.wrapper.sdk.model.SignupData;
import ai.haptik.android.wrapper.sdk.HaptikSDK;

import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;

public class HaptikChatbotModule extends ReactContextBaseJavaModule {
  public ReactApplicationContext reactContext;

  HaptikChatbotModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
  }

  @ReactMethod
  public void launchCustomSignUpConversation(String uuid, String userName, String mobile) {
    SignupData signupData = new SignupData();
    signupData.setAuthCode(userName);
    signupData.setAuthId(uuid);
    signupData.setSignupType("third_party");
    signupData.setMobileNo(mobile);
    HaptikSDK.INSTANCE.setLaunchMessage("Hello Baazigar", true);
    HaptikSDK.INSTANCE.loadConversation(signupData, response -> null);
  }

  @ReactMethod
  public void userLoggedOut(){
    HaptikSDK.INSTANCE.logout(reactContext);
  }

  @Override
  public String getName(){
    return "RNHapticChatbot";
  }
}
