package com.baazigames.pokerbaazi.nativemodules.haptikChatbot;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;

import ai.haptik.android.wrapper.sdk.HaptikSDK;
import ai.haptik.android.wrapper.sdk.model.InitData;
import ai.haptik.android.wrapper.sdk.model.SignupData;
import org.json.JSONException;
import org.json.JSONObject;

public class HaptikChatBotModule extends ReactContextBaseJavaModule {
  private final ReactApplicationContext reactContext;
  private boolean initialized = false;

  HaptikChatBotModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
  }

  private void initialiseHaptikChatBot(ReadableMap options){

    if(!initialized) {
      String privacyPolicyUrl = options.getString("privacyPolicyUrl");

      InitData initData = new InitData();
      initData.setPrimaryColor("#041B67");
      initData.setComposerPlaceholder("Type Message....");
      initData.setNoHeader(false);
      initData.setInitializeLanguage("en");
      if (privacyPolicyUrl != null) {
        initData.setPrivacyPolicyUrl(privacyPolicyUrl);
      }
      HaptikSDK.INSTANCE.init(reactContext, initData);
      initialized = true;
    }
  }

  @ReactMethod
  public void startChat(ReadableMap options) throws JSONException {

    String uuid = options.getString("uuid");
    String userName = options.getString("userName");
    String mobile = options.getString("mobile");
    String signupType = options.getString("signupType");
    String firstName = options.getString("firstName");
    String lastName = options.getString("lastName");
    JSONObject customDataObject = new JSONObject();
    customDataObject.put("firstName", firstName);
    customDataObject.put("lastName", lastName);
    initialiseHaptikChatBot(options);

    SignupData signupData = new SignupData();

    signupData.setAuthId(uuid != null ? uuid : "");
    signupData.setAuthCode(userName!= null ? userName : "");
    signupData.setUserName(userName!= null ? userName : "");
    signupData.setMobileNo(mobile!= null ? mobile : "");
    signupData.setSignupType(signupType!= null ? signupType : "");
    signupData.setCustomData(customDataObject);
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
