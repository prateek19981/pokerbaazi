package com.baazigames.pokerbaazi.nativemodules.ctnotification;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

public class CTNotificationModule extends ReactContextBaseJavaModule {

  // For keeping track if notification data has been sent on JS side
  // and avoiding 'Map already consumed' error if readOnceAsync method is called again
  private boolean notificationDataAlreadyRead;

  public CTNotificationModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.notificationDataAlreadyRead = false;
  }

  @NonNull
  @Override
  public String getName() {
    return "CTNotification";
  }

  public WritableMap getNotificationData() {
    if(!this.notificationDataAlreadyRead) {
      this.notificationDataAlreadyRead = true;
      CTSaveNotification savedNotification = CTSaveNotification.getInstance();
      return savedNotification.getNotificationData();
    }
    return null;
  }

  @ReactMethod
  public void readOnceAsync(Callback successCallback) {
    successCallback.invoke(getNotificationData());
  }

}
