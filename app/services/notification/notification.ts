import PushNotification, {
    PushNotificationScheduleObject,
    PushNotificationPermissions } from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios'
import { Platform } from "react-native"
const isIOS = Platform.OS === 'ios'
const debag = (...args) =>  __DEV__ && console.log(...args)

export class Notification {
    constructor(onOpenNotification ?:  any) {
        this.configure(onOpenNotification)
    }

    configure (onOpenNotification) {
      
        PushNotification.configure({
            onRegister: function(token){
                debag('[Notification Service] onRegister: ', token)
            },
            onNotification (notification) {
                if (!notification.data){return}
                onOpenNotification && onOpenNotification(isIOS ? notification.data.item: notification.data)

                // Only call callback if not from foreground
                if (isIOS){
                    notification.finish(PushNotificationIOS.FetchResult.NoData)
                }
            },
             // IOS only(optional): default: all - Permissions to register.
             permissions:{
                alert: true,
                badge: true,
                sound: true,
            },
            //should the initial notification be popped automaticaly
            //default: true
            popInitialNotification: true,
            /**
            * (optional) default: true
            * - Specified if permissions (ios) and token (android and ios) will requested or not
            * - if not, you must call PushNotificationsHundler.requestPermissions() later
            * - if you are not using remote notification or do not have Firebase installed, use this:
            * requestPermissions: Platform.OS === 'ios'
            */
           requestPermissions: true,
        })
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
        PushNotification.cancelLocalNotifications({ id })
        // PushNotification.cancelAllLocalNotifications({ id })
    }

    cancelAll () {
        if (isIOS){
            PushNotificationIOS.removeAllDeliveredNotifications()
        } else{
            PushNotification.cancelAllLocalNotifications()
        }
    }
    
}