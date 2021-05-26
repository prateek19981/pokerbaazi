package com.baazigames.newpoker.utils;

import android.content.Context;
import android.util.Log;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

import java.io.File;
import java.util.Date;

import io.sentry.Sentry;

public class UtilsModule extends ReactContextBaseJavaModule {

  private Context appContext;
  UtilsModule(ReactApplicationContext context) {
    super(context);
    appContext = context;
  }

  private static boolean deleteFile(File file) {
    boolean deletedAll = true;
    if (file != null) {
      if (file.isDirectory()) {
        String[] children = file.list();
        if(children != null) {
          for (String child : children) {
            deletedAll = deleteFile(new File(file, child)) && deletedAll;
          }
        }
      } else {
        deletedAll = file.delete();
      }
    }

    return deletedAll;
  }

  private void clearCache(File cacheDirectory) {
    if (cacheDirectory.exists()) {
      String[] fileNames = cacheDirectory.list();
      if(fileNames != null) {
        for (String fileName : fileNames) {
          if (
            !fileName.equals("databases")
              && !fileName.equals("shared_prefs")
              && !fileName.equals("lib-main")
              && !fileName.equals("files")
          ) {
            deleteFile(new File(cacheDirectory, fileName));
          }
        }
      }
    }
  }

  @ReactMethod
  public void clearAndroidCache(Promise promise) {
    try {
      WritableMap map = Arguments.createMap();

      long startTime = new Date().getTime();
      File cacheDirectory = appContext.getCacheDir();
      if (cacheDirectory != null && cacheDirectory.getParent() != null) {
        File applicationDirectory = new File(cacheDirectory.getParent());
        clearCache(applicationDirectory);
      }
      File externalCacheDirectory = appContext.getExternalCacheDir();
      clearCache(externalCacheDirectory);

      long timeTaken = new Date().getTime() - startTime;
      Sentry.captureMessage("Time taken for clearing cache : " + timeTaken);

      map.putDouble("timeTaken", timeTaken);

      promise.resolve(map);

    } catch (Exception exception){
      promise.reject("CLEAR_CACHE_FAILED", exception);
    }
  }

  @Override
  public String getName() {
    return "AndroidUtils";
  }

}
