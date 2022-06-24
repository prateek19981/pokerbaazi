package com.baazigames.pokerbaazi.nativemodules.utils;

import static com.facebook.common.internal.Objects.firstNonNull;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.lang.reflect.Field;
import java.util.Date;
import java.util.List;

public class UtilsModule extends ReactContextBaseJavaModule {

  private final Context appContext;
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

  private boolean isSystemPackage(ResolveInfo resolveInfo) {
    try {
      return ((resolveInfo.activityInfo.applicationInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0);
    } catch (Exception e) {
      return false;
    }
  }

  private Date installTimeFromPackageManager(PackageManager packageManager, String packageName) {
    // API level 9 and above have the "firstInstallTime" field.
    // Check for it with reflection and return if present.
    try {
      PackageInfo info = packageManager.getPackageInfo(packageName, 0);
      Field field = PackageInfo.class.getField("firstInstallTime");
      long timestamp = field.getLong(info);
      return new Date(timestamp);
    } catch (PackageManager.NameNotFoundException e) {
      return null; // package not found
    } catch (IllegalAccessException | NoSuchFieldException | IllegalArgumentException | SecurityException e) {
      e.printStackTrace();
    }
    // field wasn't found
    return null;
  }

  private Date apkUpdateTime(PackageManager pm, String packageName) {
    try {
      ApplicationInfo info = pm.getApplicationInfo(packageName, 0);
      File apkFile = new File(info.sourceDir);
      return apkFile.exists() ? new Date(apkFile.lastModified()) : null;
    } catch (PackageManager.NameNotFoundException e) {
      return null; // package not found
    }
  }

  private Date getInstallTime(PackageManager pm, String packageName) {
    return firstNonNull(
      installTimeFromPackageManager(pm, packageName),
      apkUpdateTime(pm, packageName));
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

      map.putDouble("timeTaken", timeTaken);

      promise.resolve(map);

    } catch (Exception exception){
      promise.reject("CLEAR_CACHE_FAILED", exception);
    }
  }

  @ReactMethod
  public void getApps(Promise promise) throws JSONException {
    final JSONObject allInstalledAppsJson= new JSONObject();

    PackageManager pm = appContext.getPackageManager();
    Intent intent = new Intent(Intent.ACTION_MAIN, null);
    intent.addCategory(Intent.CATEGORY_LAUNCHER);
    List<ResolveInfo> apps = pm.queryIntentActivities(intent, PackageManager.GET_META_DATA);

    final JSONArray allInstalledAppsJsonArray = new JSONArray();
    for (ResolveInfo app : apps) {
      JSONObject installedApp = new JSONObject();

      installedApp.put("isSystem", isSystemPackage(app));

      String packageName = "NOT_FOUND";
      try {
        packageName = app.activityInfo.packageName;
      } catch (Exception e) {
        e.printStackTrace();
      }
      installedApp.put("packageName", packageName);

      String appName = "NOT_FOUND";
      try {
        appName = (String) pm.getApplicationLabel(pm.getApplicationInfo(packageName, PackageManager.GET_META_DATA));
      } catch (PackageManager.NameNotFoundException e) {
        e.printStackTrace();

      }
      installedApp.put("appName", appName);

      String appInstallTime = "NOT_FOUND";
      try {
        Date installTime = getInstallTime(pm, packageName);
        appInstallTime = installTime.toString();
      } catch (Exception e) {
        e.printStackTrace();
      }
      installedApp.put("appInstallTime", appInstallTime);

      allInstalledAppsJsonArray.put(installedApp);
    }
    allInstalledAppsJson.put("installedApps", allInstalledAppsJsonArray);
    promise.resolve(allInstalledAppsJson.toString());
  }

  @NonNull
  @Override
  public String getName() {
    return "AndroidUtils";
  }

}
