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
    String txnId = options.getString("txnId");
    String subType = options.getString("subType");
    String amount = options.getString("amount");
    String date = options.getString("date");
    String balance = options.getString("balance");
    String status = options.getString("status");
    String isFraud = options.getString("isFraud");
    String depositCode = options.getString("depositCode");
    String launchMessage = options.getString("launchMessage");
    String email =  options.getString("email");
    JSONObject customDataObject = new JSONObject();
    customDataObject.put("firstName", firstName);
    customDataObject.put("lastName", lastName);
    customDataObject.put("txn_id", txnId);
    customDataObject.put("sub_type", subType);
    customDataObject.put("amount", amount);
    customDataObject.put("date", date);
    customDataObject.put("balance", balance);
    customDataObject.put("status", status);
    customDataObject.put("is_fraud", isFraud);
    customDataObject.put("deposit_code", depositCode);
    customDataObject.put("email", email);
    initialiseHaptikChatBot(options);

    SignupData signupData = new SignupData();

    signupData.setAuthId(uuid != null ? uuid : "");
    signupData.setAuthCode(userName!= null ? userName : "");
    signupData.setUserName(userName!= null ? userName : "");
    signupData.setMobileNo(mobile!= null ? mobile : "");
    signupData.setSignupType(signupType!= null ? signupType : "");
    signupData.setCustomData(customDataObject);
    HaptikSDK.INSTANCE.loadConversation(signupData, response -> null);
    if (!launchMessage.isEmpty()) {
      HaptikSDK.INSTANCE.setLaunchMessage(launchMessage, true);
    }
  }

  @ReactMethod
  public void startChatGuest() {
    // HaptikSDK.INSTANCE.loadGuestConversation(response -> null);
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
