package com.baazigames.pokerbaazi.utils;

import android.util.Log;

import com.baazigames.pokerbaazi.BuildConfig;

public class Logger {

  private static final boolean STAGING = "staging".equals(BuildConfig.BUILD_TYPE);

  private static String getTag(String tag){
    final String TAG = BuildConfig.TAG;

    if(tag == null || (tag.isEmpty())){
      return TAG;
    } else {
      return TAG + " - " + tag;
    }
  }

  public static void e(String tag, String msg) {
    if (BuildConfig.DEBUG) {
      Log.e(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.e(getTag(tag), msg);
      }
    }
  }

  public static void w(String tag, String msg) {
    if (BuildConfig.DEBUG) {
      Log.w(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.w(getTag(tag), msg);
      }
    }
  }

  public static void i(String tag, String msg) {
    if (BuildConfig.DEBUG) {
      Log.i(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.i(getTag(tag), msg);
      }
    }
  }

  public static void d(String tag, String msg) {
    if (BuildConfig.DEBUG) {
      Log.d(getTag(tag), msg);
    } else {
      if(STAGING){
        Log.d(getTag(tag), msg);
      }
    }
  }

}
