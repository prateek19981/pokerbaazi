import PushNotification, {
    PushNotificationScheduleObject,
    PushNotificationOptions,
    PushNotificationPermissions } from 'react-native-push-notification';

export class Notification {
    constructor(private config: PushNotificationOptions) {
        this.configure(config)
    }

    configure (config) {
        this.config = config;
        PushNotification.configure(this.config)
    }

    checkPermissions () {
        return new Promise<PushNotificationPermissions>((res, rej) => {
            try {
                PushNotification.checkPermissions(permissions => {
                  res(permissions)
                });
              } catch (err) {
                rej(err)
              }
        })
    }

    add (notification: PushNotificationScheduleObject) {
        const { date, ...localNotificationObject } = notification;
        if (date <= new Date()) {
          PushNotification.localNotification(localNotificationObject);
        } else {
          PushNotification.localNotificationSchedule(notification);
        }
    }

    display (notification: PushNotificationScheduleObject){
        PushNotification.localNotification(notification)
    }

    schedule (notification: PushNotificationScheduleObject) {
        PushNotification.localNotificationSchedule(notification)
    }

    cancel (id: string){
        PushNotification.cancelLocalNotifications({ id });
    }

    cancelAll () {
        PushNotification.cancelAllLocalNotifications()
    }
    
}