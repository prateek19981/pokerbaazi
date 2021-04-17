package com.baazigames.newpoker;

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
        for (int i = 0; i < children.length; i++) {
          deletedAll = deleteFile(new File(file, children[i])) && deletedAll;
        }
      } else {
        deletedAll = file.delete();
      }
    }

    return deletedAll;
  }

  private void clearCache(Context context) {

    File cacheDirectory = context.getCacheDir();
    File applicationDirectory = new File(cacheDirectory.getParent());
    if (applicationDirectory.exists()) {
      String[] fileNames = applicationDirectory.list();
      for (String fileName : fileNames) {
        if (
          !fileName.equals("databases")
            && !fileName.equals("shared_prefs")
            && !fileName.equals("lib-main")
        ) {
          deleteFile(new File(applicationDirectory, fileName));
        }
      }
    }
  }

  @Override
  public void onReceive(Context context, Intent intent) {
    clearCache(context);
  }
}
