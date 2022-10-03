package com.baazigames.pokerbaazi;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import com.clevertap.android.sdk.CleverTapAPI;
import com.google.firebase.messaging.RemoteMessage;
import com.clevertap.android.sdk.pushnotification.fcm.CTFcmMessageHandler;
import com.clevertap.android.sdk.pushnotification.NotificationInfo;
import android.util.Log;
import android.os.Bundle;
import org.json.JSONException;
import java.io.File;
import java.util.Map;

public class UpdateReceiver extends BroadcastReceiver {


  public static boolean deleteFile(File file) {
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

  @Override
  public void onReceive(Context context, Intent intent) {
    File cacheDirectory = context.getCacheDir();
    if(cacheDirectory != null && cacheDirectory.getParent() != null) {
      File applicationDirectory = new File(cacheDirectory.getParent());
      clearCache(applicationDirectory);
    }
    File externalCacheDirectory = context.getExternalCacheDir();
    clearCache(externalCacheDirectory);
  }

  public void onReceivePassThroughMessage(Context context, RemoteMessage message) {
    try {
      if (message.getData().size() > 0) {
        Bundle extras = new Bundle();
        for (Map.Entry<String, String> entry : message.getData().entrySet()) {
          extras.putString(entry.getKey(), entry.getValue());
        }

        NotificationInfo info = CleverTapAPI.getNotificationInfo(extras);
        if (info.fromCleverTap) {
          new CTFcmMessageHandler().createNotification(context, message);    //method for rendering push templates as well as standard push notifications
          //CleverTapAPI.createNotification(getApplicationContext(), extras);   method for rendering standard push notifications
        } else {
          // not from CleverTap handle yourself or pass to another provider
        }
      }
    } catch (Throwable t) {
      Log.d("MYFCMLIST", "Error parsing FCM message", t);
    }
  }

  public void onNewToken(Context context, String token) {
    CleverTapAPI.getDefaultInstance(context).pushFcmRegistrationId(token,true);
  }
}
