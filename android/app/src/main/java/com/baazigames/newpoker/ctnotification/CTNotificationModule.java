package com.baazigames.newpoker.ctnotification;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.WritableMap;
import com.baazigames.newpoker.ctnotification.CTSaveNotification;
import java.util.Map;
import android.util.Log;

public class CTNotificationModule extends ReactContextBaseJavaModule {
  private WritableMap notificationData;
  // For keeping track if notification data has been sent on JS side
  // and avoiding 'Map already consumed' error if readOnceAsync method is called again
  private boolean readNotificationData;

  public CTNotificationModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.notificationData = null;
    this.readNotificationData = false;
  }

  @Override
  public String getName() {
    return "CTNotification";
  }

  public WritableMap getNotificationData() {
    CTSaveNotification savedNotification = CTSaveNotification.getInstance();
    this.notificationData = savedNotification.getNotificationData();
    return notificationData;
  }

  @ReactMethod
  public void readOnceAsync(Callback successCallback) {
  if(!this.readNotificationData){
    successCallback.invoke(getNotificationData());
    this.readNotificationData = true;
    this.notificationData = null;
    }
  }

}
