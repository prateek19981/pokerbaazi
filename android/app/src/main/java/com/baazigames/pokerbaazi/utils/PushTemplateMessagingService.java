package com.baazigames.pokerbaazi.utils;

import androidx.annotation.NonNull;

import com.clevertap.android.sdk.pushnotification.fcm.CTFcmMessageHandler;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

public class PushTemplateMessagingService extends FirebaseMessagingService {
  @Override
  public void onMessageReceived(@NonNull RemoteMessage remoteMessage) {
    new CTFcmMessageHandler().createNotification(getApplicationContext(), remoteMessage);
  }

  @Override
  public void onNewToken(@NonNull String token) {
    super.onNewToken(token);
  }
}
