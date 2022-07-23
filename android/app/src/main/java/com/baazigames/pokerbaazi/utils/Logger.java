package com.baazigames.pokerbaazi.utils;

import android.util.Log;

import com.baazigames.pokerbaazi.BuildConfig;

import io.sentry.Sentry;
import io.sentry.SentryLevel;

public class Logger {

  private static final boolean STAGING = "staging".equals(BuildConfig.BUILD_TYPE);

  private static String getTag(String tag){
    final String TAG = BuildConfig.TAG;

    if(tag == null || ("".equals(tag))){
      return TAG;
    } else {
      return TAG + " - " + tag;
    }
  }

  public static void e(String tag, String msg, boolean sentryLog) {
    if (BuildConfig.DEBUG) {
      Log.e(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.e(getTag(tag), msg);
      }
      if(sentryLog) {
        Sentry.captureMessage(tag + " - " + msg, SentryLevel.ERROR);
      }
    }
  }

  public static void w(String tag, String msg, boolean sentryLog) {
    if (BuildConfig.DEBUG) {
      Log.w(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.w(getTag(tag), msg);
      }
      if(sentryLog) {
        Sentry.captureMessage(tag + " - " + msg, SentryLevel.WARNING);
      }
    }
  }

  public static void i(String tag, String msg, boolean sentryLog) {
    if (BuildConfig.DEBUG) {
      Log.i(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.i(getTag(tag), msg);
      }
      if(sentryLog) {
        Sentry.captureMessage(tag + " - " + msg, SentryLevel.INFO);
      }
    }
  }

  public static void d(String tag, String msg, boolean sentryLog) {
    if (BuildConfig.DEBUG) {
      Log.d(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.d(getTag(tag), msg);
      }
      if(sentryLog) {
        Sentry.captureMessage(tag + " - " + msg, SentryLevel.DEBUG);
      }
    }
  }

  public static void e(String tag, String msg) {
    Logger.e(tag, msg, false);
  }

  public static void w(String tag, String msg) {
    Logger.w(tag, msg, false);
  }

  public static void i(String tag, String msg) {
    Logger.i(tag, msg, false);
  }

  public static void d(String tag, String msg) {
    Logger.d(tag, msg, false);
  }

}
