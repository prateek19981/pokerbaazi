package com.baazigames.pokerbaazi.nativemodules.appPerformance;
import com.baazigames.pokerbaazi.BuildConfig;

import androidx.annotation.NonNull;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.uimanager.ViewManager;

import com.google.firebase.perf.FirebasePerformance;
import com.google.firebase.perf.metrics.Trace;
public class AppPerformanceModule extends ReactContextBaseJavaModule {
  private final ReactApplicationContext appContext;
  private static Trace appLoadTrace;
  private static Trace splashTrace;
  private static Trace appInitTrace;
  AppPerformanceModule(ReactApplicationContext context) {
    super(context);
    appContext = context;
  }
  @ReactMethod
  public void stopAppLoadTrace() {
    if (BuildConfig.BUILD_TYPE != "debug") {
      try{
        appLoadTrace.stop();
      } catch(Exception e){
        e.printStackTrace();
      }
    }
  }
  public static void startAppLoadTrace(){
    if (BuildConfig.BUILD_TYPE != "debug") {
      appLoadTrace = FirebasePerformance.getInstance().newTrace("APP_LOAD_TIME");
      appLoadTrace.start();
    }
  }
  @ReactMethod
  public void stopAppInitTrace() {
    if (BuildConfig.BUILD_TYPE != "debug") {
      try {
        appInitTrace.stop();
      } catch(Exception e) {
        e.printStackTrace();
      }
    }
  }
  @ReactMethod
  public static void startAppInitTrace() {
    if (BuildConfig.BUILD_TYPE != "debug") {
      appInitTrace = FirebasePerformance.getInstance().newTrace("APP_INIT_TIME");
      appInitTrace.start();
    }
  }
  @ReactMethod
  public void stopSplashTrace() {
    if (BuildConfig.BUILD_TYPE != "debug") {
      try {
        splashTrace.stop();
      } catch(Exception e) {
        e.printStackTrace();
      }
    }
  }
  public static void startSplashTrace() {
    if (BuildConfig.BUILD_TYPE != "debug") {
      splashTrace = FirebasePerformance.getInstance().newTrace("SPLASH_LOAD_TIME");
      splashTrace.start();
    }
  }
  @NonNull
  @Override
  public String getName() {
    return "AppPerformance";
  }
}
