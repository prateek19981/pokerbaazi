package com.baazigames.newpoker.utils;

import android.content.Context;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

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
          ) {
            deleteFile(new File(cacheDirectory, fileName));
          }
        }
      }
    }
  }

  @ReactMethod
  public void clearAndroidCache() {
    long startTime = new Date().getTime();
    File cacheDirectory = appContext.getCacheDir();
    if(cacheDirectory != null && cacheDirectory.getParent() != null) {
      File applicationDirectory = new File(cacheDirectory.getParent());
      clearCache(applicationDirectory);
    }
    File externalCacheDirectory = appContext.getExternalCacheDir();
    clearCache(externalCacheDirectory);

    long endTime = new Date().getTime();
    Sentry.captureMessage("Time taken for clearing cache : " + (endTime - startTime));
  }

  @Override
  public String getName() {
    return "AndroidUtils";
  }

}
