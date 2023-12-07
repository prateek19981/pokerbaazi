package com.baazigames.pokerbaazi.nativemodules.truecaller;

import android.app.Activity;
import android.content.Intent;

import androidx.fragment.app.FragmentActivity;

import com.baazigames.pokerbaazi.utils.Logger;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.BaseActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.truecaller.android.sdk.oAuth.CodeVerifierUtil;
import com.truecaller.android.sdk.oAuth.TcOAuthCallback;
import com.truecaller.android.sdk.oAuth.TcOAuthData;
import com.truecaller.android.sdk.oAuth.TcOAuthError;
import com.truecaller.android.sdk.oAuth.TcSdk;
import com.truecaller.android.sdk.oAuth.TcSdkOptions;

import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

import java.math.BigInteger;
import java.security.SecureRandom;
import java.util.Objects;

import kotlin.jvm.internal.Intrinsics;

public final class TrueCallerAuthModule extends ReactContextBaseJavaModule implements TcOAuthCallback {
  private final ReactApplicationContext reactContext;
  private Promise promise;
  private final String TAG;
  private final String codeVerifier;
  private final String codeChallenge;

  public TrueCallerAuthModule(@NotNull ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
    this.TAG = "TrueCallerAuthModule";
    this.codeVerifier = CodeVerifierUtil.Companion.generateRandomCodeVerifier();
    this.codeChallenge = CodeVerifierUtil.Companion.getCodeChallenge(this.codeVerifier);
    this.initTrueCaller();
    this.reactContext.addActivityEventListener(new BaseActivityEventListener() {
      public void onActivityResult(@NotNull Activity activity, int requestCode, int resultCode, @Nullable Intent intent) {
        Intrinsics.checkNotNullParameter(activity, "activity");
        super.onActivityResult(activity, requestCode, resultCode, intent);

        try {
          if (requestCode == TcSdk.SHARE_PROFILE_REQUEST_CODE) {
            TcSdk.getInstance().onActivityResultObtained((FragmentActivity)activity, requestCode, resultCode, intent);
          }
        } catch (Exception var6) {
          Logger.e("TrueCallerAuthModule", var6.toString());
        }

      }
    });
  }
  private void initTrueCaller() {
    Logger.i(this.TAG, "initTrueCaller");
    TcSdkOptions tcSdkOptions = (new TcSdkOptions.Builder(this.reactContext, this))
      .loginTextPrefix(TcSdkOptions.LOGIN_TEXT_PREFIX_TO_GET_STARTED)
      .ctaText(TcSdkOptions.CTA_TEXT_CONTINUE)
      .buttonShapeOptions(TcSdkOptions.BUTTON_SHAPE_ROUNDED)
      .footerType(TcSdkOptions.FOOTER_TYPE_ANOTHER_METHOD)
    .build();
    TcSdk.init(tcSdkOptions);
  }

  public void onVerificationRequired(@Nullable TcOAuthError tcOAuthError) {
  }

  public void onSuccess(@NotNull TcOAuthData tcOAuthData) {
    if (this.promise != null) {
      WritableMap map = Arguments.createMap();
      map.putString("codeVerifier", this.codeVerifier);
      map.putString("authorizationCode", tcOAuthData.getAuthorizationCode());
      map.putString("scopesGranted", tcOAuthData.getScopesGranted().toString());
      map.putString("state", tcOAuthData.getState());
      map.putBoolean("success", true);
      this.promise.resolve(map);
    }

  }

  public void onFailure(@NotNull TcOAuthError tcOAuthError) {
    Logger.i(this.TAG, "onFailure - " + tcOAuthError.getErrorCode() + " - " + tcOAuthError.getErrorMessage());
    if (this.promise != null) {
      WritableMap map = Arguments.createMap();
      map.putInt("errorCode", tcOAuthError.getErrorCode());
      map.putString("errorMessage", tcOAuthError.getErrorMessage());
      map.putBoolean("success", false);
      this.promise.resolve(map);
    }
  }

  private boolean isTrueCallerUsable() {
    return TcSdk.getInstance() != null && TcSdk.getInstance().isOAuthFlowUsable() && this.codeChallenge != null;
  }

  @ReactMethod
  public void isSDKUsable(@NotNull Promise promise) {
    Logger.i(this.TAG, "isSDKUsable - " + this.isTrueCallerUsable());
    WritableMap map = Arguments.createMap();
    try {
      promise.resolve(this.isTrueCallerUsable());
    } catch (Exception exception) {
      promise.resolve(false);
    }

  }

  @ReactMethod
  public void authenticate(@NotNull Promise promise) {
    try {
      if (this.isTrueCallerUsable()) {
        String stateRequested = (new BigInteger(130, new SecureRandom())).toString(32);
        TcSdk.getInstance().setOAuthState(stateRequested);
        TcSdk.getInstance().setOAuthScopes(new String[]{"profile", "phone"});
        TcSdk.getInstance().setCodeChallenge(this.codeChallenge);

        this.promise = promise;
        TcSdk.getInstance().getAuthorizationCode((FragmentActivity) Objects.requireNonNull(this.getCurrentActivity()));
      } else {
        WritableMap map = Arguments.createMap();
        map.putInt("errorCode", -1);
        map.putString("errorMessage", "TrueCaller app not installed or not logged in");
        map.putBoolean("success", false);
        promise.resolve(map);
      }
    } catch (Exception exception) {
      promise.reject(exception);
    }

  }

  @NotNull
  public String getName() {
    return "TrueCallerAuthModule";
  }

}
