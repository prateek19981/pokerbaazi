import messaging from '@react-native-firebase/messaging'
import AsyncStorage from '@react-native-community/async-storage'
import {Platform} from 'react-native'

const isIOS = Platform.OS === 'ios'

export class FCM {
    /**
     * Check Token
     */
    async hasToken() {
        try {
            const fcmToken = await AsyncStorage.getItem('fcmToken')
            if (!fcmToken) {
                return false
            }
            return fcmToken
        } catch (e) {
            return false
        }
    }

    async register () {
        // if (isIOS && !messaging().isDeviceRegisteredForRemoteMessages) {
        //     await messaging().registerDeviceForRemoteMessages();
        // }
        // if (isIOS){
        //     await messaging().setAutoInitEnabled(true)
        // }
    }


    async updateToken() {
        try {
          const fcmToken = await messaging().getToken()
          if (fcmToken) {
            await AsyncStorage.setItem('fcmToken', fcmToken)
            return fcmToken
          }
          return false
        } catch (e) {
          return false
        }
      }

    async removeToken() {
        try {
          await AsyncStorage.removeItem('fcmToken')
          return true
        } catch (e) {
          return false
        }
    }

    onTokenRefresh (listener) {
        messaging().onTokenRefresh(async fcmToken => {
            if (fcmToken) {
                await AsyncStorage.setItem('fcmToken', fcmToken)
            }
            listener(fcmToken)
        })
    }

    onToken(listener) {
        this.hasToken().then((fcmToken) =>{
            if (fcmToken) {
                listener(fcmToken)
            } else {
                this.updateToken().then(listener)
            }
            this.onTokenRefresh(listener)
        })
    }


    /**
     * Check Permission
     */
    async hasPermission() {
        const enabled = await messaging().hasPermission()
        if (enabled) {
            return true
        } else {
            try {
                await messaging().requestPermission()
                return true
            } catch (error) {
                return false
            }
        }
    }

    /**
   * App was Opened by an notification --> Remove it (from the notification bar)
   */
    onOpened(listener) {
        return messaging().onNotificationOpenedApp(remoteMessage =>{
            if (remoteMessage){
                const notification = remoteMessage.notification
                listener(notification)
            }

        })
    }

    onMessage(listener) {
        return messaging().onMessage((remoteMessage) => {
          const notification = remoteMessage.notification
            return listener && listener(notification)
        })
    }

    /**
     * Check if app was started by an notification
     */
    async handleInitialNotification() {
        const remoteMessage = await messaging().getInitialNotification()
        if (remoteMessage){
            const notification = remoteMessage.notification
            return notification
        }
      return null
    }

}
