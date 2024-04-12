package com.baazigames.pokerbaazi.nativemodules.appPerformance;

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
  AppPerformanceModule(ReactApplicationContext context) {
    super(context);
    appContext = context;
  }
  @ReactMethod
  public void stopAppInitTrace() {
    try {
      appLoadTrace.stop();
    } catch(Exception e) {
      e.printStackTrace();
    }
  }
  public static void startAppInitTrace() {
    appLoadTrace = FirebasePerformance.getInstance().newTrace("APP_INIT_TIME");
    appLoadTrace.start();
  }
  @ReactMethod
  public void stopSplashTrace() {
    try {
      splashTrace.stop();
    } catch(Exception e) {
      e.printStackTrace();
    }
  }
  public static void startSplashTrace() {
    splashTrace = FirebasePerformance.getInstance().newTrace("SPLASH_LOAD_TIME");
    splashTrace.start();
  }
  @NonNull
  @Override
  public String getName() {
    return "AppPerformance";
  }
}
