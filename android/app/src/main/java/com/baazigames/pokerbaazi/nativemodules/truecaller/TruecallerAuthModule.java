package com.baazigames.pokerbaazi.nativemodules.truecaller;

import android.app.Activity;
import android.content.Intent;

import androidx.annotation.NonNull;
import androidx.fragment.app.FragmentActivity;

import com.baazigames.pokerbaazi.utils.Logger;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.BaseActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.truecaller.android.sdk.ITrueCallback;
import com.truecaller.android.sdk.TrueError;
import com.truecaller.android.sdk.TrueProfile;
import com.truecaller.android.sdk.TruecallerSDK;
import com.truecaller.android.sdk.TruecallerSdkScope;

import java.util.Objects;

public class TruecallerAuthModule extends ReactContextBaseJavaModule {

  private final ReactApplicationContext reactContext;
  private Promise promise;
  private TruecallerSdkScope trueScope;

  TruecallerAuthModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
    this.initTruecaller();

      reactContext.addActivityEventListener(new BaseActivityEventListener() {
        @Override
        public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent intent) {
          super.onActivityResult(activity, requestCode, resultCode, intent);
          try{
            if (requestCode == TruecallerSDK.SHARE_PROFILE_REQUEST_CODE) {
              TruecallerSDK.getInstance().onActivityResultObtained((FragmentActivity) activity, requestCode, resultCode, intent);
            }
          } catch (Exception exception){
            Logger.e("TruecallerAuthModule", exception.toString());
          }
        }
      });
  }

  public void initTruecaller() {
    //The statement below can be ignored in-case of one-tap flow integration
    //  TruecallerSDK.getInstance().requestVerification("IN", "PHONE-NUMBER-STRING", apiCallback,(FragmentActivity) getCurrentActivity());
    ITrueCallback iTrueCallback = new ITrueCallback() {
      @Override
      public void onSuccessProfileShared(@NonNull final TrueProfile trueProfile) {

        if (promise != null) {
          WritableMap map = Arguments.createMap();
          map.putBoolean("successful", true);
          map.putString("firstName", trueProfile.firstName);
          map.putString("lastName", trueProfile.lastName);
          map.putString("phoneNumber", trueProfile.phoneNumber);
          map.putString("gender", trueProfile.gender);
          map.putString("street", trueProfile.street);
          map.putString("city", trueProfile.city);
          map.putString("zipcode", trueProfile.zipcode);
          map.putString("countryCode", trueProfile.countryCode);
          map.putString("facebookId", trueProfile.facebookId);
          map.putString("twitterId", trueProfile.twitterId);
          map.putString("email", trueProfile.email);
          map.putString("url", trueProfile.url);
          map.putString("avatarUrl", trueProfile.avatarUrl);
          map.putBoolean("isVerified", trueProfile.isTrueName);
          map.putBoolean("isAmbassador", trueProfile.isAmbassador);
          map.putString("companyName", trueProfile.companyName);
          map.putString("jobTitle", trueProfile.jobTitle);
          map.putString("payload", trueProfile.payload);
          map.putString("signature", trueProfile.signature);
          map.putString("signatureAlgorithm", trueProfile.signatureAlgorithm);
          map.putString("requestNonce", trueProfile.requestNonce);
          map.putBoolean("isBusiness", trueProfile.isBusiness);
          promise.resolve(map);
        }
      }

      @Override
      public void onFailureProfileShared(@NonNull final TrueError trueError) {
        if (promise != null) {
          String errorReason;
          switch (trueError.getErrorType()) {
            case TrueError.ERROR_TYPE_INTERNAL:
              errorReason = "ERROR_TYPE_INTERNAL";
              break;
            case TrueError.ERROR_TYPE_NETWORK:
              errorReason = "ERROR_TYPE_NETWORK";
              break;
            case TrueError.ERROR_TYPE_USER_DENIED:
              errorReason = "ERROR_TYPE_USER_DENIED";
              break;
            case TrueError.ERROR_PROFILE_NOT_FOUND:
              errorReason = "ERROR_PROFILE_NOT_FOUND";
              break;
            case TrueError.ERROR_TYPE_UNAUTHORIZED_USER:
              errorReason = "ERROR_TYPE_UNAUTHORIZED_USER";
              break;
            case TrueError.ERROR_TYPE_TRUECALLER_CLOSED_UNEXPECTEDLY:
              errorReason = "ERROR_TYPE_TRUECALLER_CLOSED_UNEXPECTEDLY";
              break;
            case TrueError.ERROR_TYPE_TRUESDK_TOO_OLD:
              errorReason = "ERROR_TYPE_TRUESDK_TOO_OLD";
              break;
            case TrueError.ERROR_TYPE_POSSIBLE_REQ_CODE_COLLISION:
              errorReason = "ERROR_TYPE_POSSIBLE_REQ_CODE_COLLISION";
              break;
            case TrueError.ERROR_TYPE_RESPONSE_SIGNATURE_MISMATCH:
              errorReason = "ERROR_TYPE_RESPONSE_SIGNATURE_MISSMATCH";
              break;
            case TrueError.ERROR_TYPE_REQUEST_NONCE_MISMATCH:
              errorReason = "ERROR_TYPE_REQUEST_NONCE_MISSMATCH";
              break;
            case TrueError.ERROR_TYPE_INVALID_ACCOUNT_STATE:
              errorReason = "ERROR_TYPE_INVALID_ACCOUNT_STATE";
              break;
            case TrueError.ERROR_TYPE_TC_NOT_INSTALLED:
              errorReason = "ERROR_TYPE_TC_NOT_INSTALLED";
              break;
            case TrueError.ERROR_TYPE_ACTIVITY_NOT_FOUND:
              errorReason = "ERROR_TYPE_ACTIVITY_NOT_FOUND";
              break;
            case TrueError.ERROR_TYPE_CONTINUE_WITH_DIFFERENT_NUMBER:
              errorReason = "ERROR_TYPE_CONTINUE_WITH_DIFFERENT_NUMBER";
              break;
            case TrueError.ERROR_TYPE_PARTNER_INFO_NULL:
              errorReason = "ERROR_TYPE_PARTNER_INFO_NULL";
              break;
            case TrueError.ERROR_TYPE_USER_DENIED_WHILE_LOADING:
              errorReason = "ERROR_TYPE_USER_DENIED_WHILE_LOADING";
              break;
            default:
              errorReason = "ERROR_TYPE_UNKNOWN";
          }
          WritableMap map = Arguments.createMap();
          map.putString("error", errorReason);
          promise.resolve(map);
        }
      }

      @Override
      public void onVerificationRequired(TrueError trueError) {
        //The statement below can be ignored in-case of one-tap flow integration
        //  TruecallerSDK.getInstance().requestVerification("IN", "PHONE-NUMBER-STRING", apiCallback,(FragmentActivity) getCurrentActivity());
      }
    };

    trueScope = new TruecallerSdkScope.Builder(reactContext, iTrueCallback)
      .consentMode(TruecallerSdkScope.CONSENT_MODE_BOTTOMSHEET)
      .loginTextPrefix(TruecallerSdkScope.LOGIN_TEXT_PREFIX_TO_GET_STARTED)
      .loginTextSuffix(TruecallerSdkScope.LOGIN_TEXT_SUFFIX_PLEASE_VERIFY_MOBILE_NO)
      .ctaTextPrefix(TruecallerSdkScope.CTA_TEXT_PREFIX_USE)
      .buttonShapeOptions(TruecallerSdkScope.BUTTON_SHAPE_ROUNDED)
      .consentTitleOption(TruecallerSdkScope.SDK_CONSENT_TITLE_LOG_IN)
      .sdkOptions(TruecallerSdkScope.SDK_OPTION_WITHOUT_OTP)
      .footerType(TruecallerSdkScope.FOOTER_TYPE_ANOTHER_METHOD)
//     .buttonColor(Color.parseColor("#000"))
//     .buttonTextColor(Color.parseColor("#fff"))
//     .privacyPolicyUrl("<YOUR-PRIVACY-POLICY-URL>")
//     .termsOfServiceUrl("<YOUR-TERMS-OF-SERVICE-URL>")
      .build();

  }
  public boolean isTruecallerUsable() {
    TruecallerSDK.clear();
    TruecallerSDK.init(trueScope);
    return TruecallerSDK.getInstance() != null  && TruecallerSDK.getInstance().isUsable();
  }

  @ReactMethod
  public void isSDKUsable(Promise promise) {
    WritableMap map = Arguments.createMap();
    try {
      map.putBoolean("status", this.isTruecallerUsable());
      promise.resolve(map);
    } catch (Exception e) {
      map.putBoolean("status", false);
      promise.resolve(map);
    }
  }

  @ReactMethod
  public void authenticate(Promise promise) {
    try {
      if (this.isTruecallerUsable()) {
        this.promise = promise;
        TruecallerSDK.getInstance().getUserProfile((FragmentActivity) Objects.requireNonNull(getCurrentActivity()));
      } else {
        WritableMap map = Arguments.createMap();
        map.putString("error", "APP_NOT_INSTALLED_OR_NOT_LOGGED_IN");
        promise.resolve(map);
      }
    } catch (Exception e) {
      promise.reject(e);
    }
  }

  @NonNull
  @Override
  public String getName() {
    return "TruecallerAuthModule";
  }
}
