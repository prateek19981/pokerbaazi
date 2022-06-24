package com.baazigames.pokerbaazi;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import java.io.File;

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
}
