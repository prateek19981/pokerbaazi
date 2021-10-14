package com.baazigames.newpoker.ctnotification;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.WritableMap;


public class CTSaveNotification  {
  private WritableMap notificationData;

  private static CTSaveNotification single_instance = null;

  public CTSaveNotification() {
    super();
    this.notificationData = null;
  }

  public void setNotificationData(WritableMap data){
    this.notificationData = data;
  }

  public WritableMap getNotificationData() {
    return notificationData;
  }

  public static CTSaveNotification getInstance()
      {
          if (single_instance == null)
              single_instance = new CTSaveNotification();

          return single_instance;
      }
}
