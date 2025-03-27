package com.baazigames.pokerbaazi.nativemodules.utils;
import com.baazigames.pokerbaazi.utils.Logger;

import static com.facebook.common.internal.Objects.firstNonNull;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.content.pm.ResolveInfo;
import android.app.DownloadManager;
import android.os.Environment;
import android.net.Uri;
import android.os.Build;
import android.util.Base64;
import android.media.MediaScannerConnection;

import androidx.annotation.NonNull;
import androidx.core.content.FileProvider;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableArray;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.lang.reflect.Field;
import java.util.Date;
import java.util.List;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.security.MessageDigest;
import java.security.cert.CertificateFactory;
import java.security.cert.X509Certificate;
import java.util.HashMap;
import java.util.Map;
public class UtilsModule extends ReactContextBaseJavaModule {

  private final Context appContext;

  UtilsModule(ReactApplicationContext context) {
    super(context);
    appContext = context;
  }

  @Override
  public Map<String, Object> getConstants() {
      final Map<String, Object> constants = new HashMap<>();
      PackageManager pManager = appContext.getPackageManager();
      PackageInfo pInfo;
      try {
          pInfo = pManager.getPackageInfo(appContext.getPackageName(), PackageManager.GET_SIGNATURES);
          constants.put("versionName", pInfo.versionName);
          constants.put("versionCode", pInfo.versionCode);
          constants.put("packageName", pInfo.packageName);
          constants.put("firstInstallTime", pInfo.firstInstallTime);
          constants.put("lastUpdateTime", pInfo.lastUpdateTime);
          constants.put("packageInstaller", pManager.getInstallerPackageName(pInfo.packageName));
          constants.put("signatures", getPackageSignatureInfo(pInfo));
      } catch (PackageManager.NameNotFoundException e) {
        Logger.e("AndroidUtils", "Getting constants '" + e + "'");
      }

      return constants;
  }

  private static boolean deleteFile(File file) {
    boolean deletedAll = true;
    if (file != null) {
      if (file.isDirectory()) {
        String[] children = file.list();
        if (children != null) {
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
      if (fileNames != null) {
        for (String fileName : fileNames) {
          if (!fileName.equals("databases")
              && !fileName.equals("shared_prefs")
              && !fileName.equals("lib-main")
              && !fileName.equals("files")) {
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

    } catch (Exception exception) {
      promise.reject("CLEAR_CACHE_FAILED", exception);
    }
  }

  @ReactMethod
  public void getApps(Promise promise) throws JSONException {
    final JSONObject allInstalledAppsJson = new JSONObject();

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


  @ReactMethod
  public void getApkInfo(String apkPath, Promise promise) {
    try {
        PackageManager pm = getReactApplicationContext().getPackageManager();
        PackageInfo packageInfo = pm.getPackageArchiveInfo(apkPath, PackageManager.GET_SIGNATURES);

        if (packageInfo != null) {
            WritableMap apkInfo = Arguments.createMap();
            apkInfo.putString("versionName", packageInfo.versionName);
            apkInfo.putInt("versionCode", packageInfo.versionCode);
            apkInfo.putString("packageName", packageInfo.packageName);
            apkInfo.putString("packageInstaller", pm.getInstallerPackageName(packageInfo.packageName));
            apkInfo.putArray("signatures", getPackageSignatureInfo(packageInfo));

            promise.resolve(apkInfo);
        } else {
            promise.reject("ERROR", "Could not retrieve APK info");
        }
    } catch (Exception e) {
        promise.reject("ERROR", e.getMessage());
    }
  }

  @ReactMethod
  public void installApk(String filePath, String fileProviderAuthority) {
    File file = new File(filePath);
    if (!file.exists()) {
        Logger.e("AndroidUtils", "installApk: file does not exist '" + filePath + "'");
        return; // Ideally, reject the promise here
    }

    if (Build.VERSION.SDK_INT >= 24) {
        Uri contentUri;
        try {
            contentUri = FileProvider.getUriForFile(getReactApplicationContext(), fileProviderAuthority, file);
        } catch (Exception e) {
            Logger.e("AndroidUtils", "installApk exception with authority name '" + e + "'");
            throw e; // Consider rejecting the promise here
        }
        Intent installApp = new Intent(Intent.ACTION_INSTALL_PACKAGE);
        installApp.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        installApp.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        installApp.setData(contentUri);
        installApp.putExtra(Intent.EXTRA_INSTALLER_PACKAGE_NAME, getReactApplicationContext().getApplicationInfo().packageName);
        getReactApplicationContext().startActivity(installApp);
    } else {
        String cmd = "chmod 777 " + file;
        try {
            Runtime.getRuntime().exec(cmd);
        } catch (Exception e) {
            Logger.e("AndroidUtils", "installApk exception '" + e + "'");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_VIEW);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        intent.setDataAndType(Uri.parse("file://" + file), "application/vnd.android.package-archive");
        getReactApplicationContext().startActivity(intent);
    }
  }

  @ReactMethod
  public void downloadFile(String url, String fileName, Promise promise) {
    try {
      DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
      request.setTitle("Downloading " + fileName);
      request.setDescription("File is being downloaded...");
      request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);

      // Set the download destination to the public Downloads folder
      request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName);

      DownloadManager downloadManager = (DownloadManager) appContext.getSystemService(Context.DOWNLOAD_SERVICE);
      downloadManager.enqueue(request);

      promise.resolve("Download started for: " + fileName);
    } catch (Exception e) {
      promise.reject("DOWNLOAD_ERROR", e);
    }
  }

  @ReactMethod
  public void getDownloadsFolderPath(Promise promise) {
    try {
        File downloadsDirectory = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
        String downloadsPath = downloadsDirectory.getAbsolutePath();
        promise.resolve(downloadsPath);
    } catch (Exception e) {
        promise.reject("ERROR", "Failed to get Downloads folder path", e);
    }
  }

  @ReactMethod
  public void scanFile(String path, final Promise promise) {
    File file = new File(path);
    if (!file.exists()) {
        promise.reject("ERROR", "File not found at path: " + path);
        return;
    }
    try {
      MediaScannerConnection.scanFile(
        this.getReactApplicationContext(),
        new String[]{path},
        null,
        new MediaScannerConnection.OnScanCompletedListener() {
          @Override
          public void onScanCompleted(String path, Uri uri) {
            if (uri != null) {
              promise.resolve(path);
            } else {
              promise.reject("ERROR", "Failed to scan file.");
            }
          }
        }
      );
    } catch (Exception e) {
      promise.reject("ERROR", "Failed to Save image to gallery", e);
    }
  }

  @ReactMethod
  public void copyFileToPublicDir(String srcPath, String destPath, final Promise promise) {
    try {
        File srcFile = new File(srcPath);
        File destFile = new File(destPath);

        // Copy the file
        FileInputStream inStream = new FileInputStream(srcFile);
        FileOutputStream outStream = new FileOutputStream(destFile);

        byte[] buffer = new byte[1024];
        int length;
        while ((length = inStream.read(buffer)) > 0) {
            outStream.write(buffer, 0, length);
        }

        inStream.close();
        outStream.close();

        promise.resolve(destFile.getAbsolutePath());
    } catch (IOException e) {
        promise.reject("ERROR", "Failed to copy file to public directory: " + e.getMessage());
    }
  }

  private WritableArray getPackageSignatureInfo(PackageInfo pInfo) {
      WritableArray signaturesReturn = Arguments.createArray();
      final Signature[] arrSignatures = pInfo.signatures;
      for (Signature sig : arrSignatures) {
          final byte[] rawCert = sig.toByteArray();
          WritableMap signatureReturn = Arguments.createMap();

          InputStream certStream = new ByteArrayInputStream(rawCert);
          try {
              CertificateFactory certFactory = CertificateFactory.getInstance("X509");
              X509Certificate x509Cert = (X509Certificate) certFactory.generateCertificate(certStream);
              signatureReturn.putString("subject", x509Cert.getSubjectDN().toString());
              signatureReturn.putString("issuer", x509Cert.getIssuerDN().toString());
              signatureReturn.putString("serialNumber", x509Cert.getSerialNumber().toString());
              signatureReturn.putInt("signature", sig.hashCode());
              signatureReturn.putString("toString", x509Cert.toString());
              signatureReturn.putString("thumbprint", getThumbprint(x509Cert));
          } catch (Exception e) {
              e.printStackTrace();
          }
          signaturesReturn.pushMap(signatureReturn);
      }
      return signaturesReturn;
    }

  private static String getThumbprint(X509Certificate cert) throws Exception {
      MessageDigest md = MessageDigest.getInstance("SHA-256");
      byte[] der = cert.getEncoded();
      md.update(der);
      byte[] bytes = md.digest();
      StringBuilder sb = new StringBuilder(2 * bytes.length);
      for (byte b : bytes) {
          sb.append("0123456789ABCDEF".charAt((b & 0xF0) >> 4));
          sb.append("0123456789ABCDEF".charAt((b & 0x0F)));
      }
      String hex = sb.toString();
      return hex.toLowerCase();
  }


  @NonNull
  @Override
  public String getName() {
    return "AndroidUtils";
  }

}
