package com.baazigames.pokerbaazi.nativemodules.ctnotification;
import com.facebook.react.bridge.WritableMap;


public class CTSaveNotification  {
  private static CTSaveNotification single_instance = null;
  private WritableMap notificationData;

  public CTSaveNotification() {
    super();
    this.notificationData = null;
  }

  public static CTSaveNotification getInstance()
      {
          if (single_instance == null)
              single_instance = new CTSaveNotification();

          return single_instance;
      }

  public WritableMap getNotificationData() {
    return notificationData;
  }

  public void setNotificationData(WritableMap data){
    this.notificationData = data;
  }
}
