import messaging from '@react-native-firebase/messaging'

import { config } from '@config'

import { getFirebaseUser } from '../firebase-oauth/react-hooks/firebase-config'
import { Storage } from '../../utils/storage'
import { Device } from '@baazi-games/rn-utils-device'

type TokenRefreshCallback = ({ deviceToken, firebaseIdToken }) => void

const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission()
  return authStatus === messaging.AuthorizationStatus.AUTHORIZED || authStatus === messaging.AuthorizationStatus.PROVISIONAL

}

export const getFirebaseNotificationToken = async (onTokenRefresh?: TokenRefreshCallback) => {
  try {
    if (await requestUserPermission()) {
      const token = await messaging().getToken()
      if (token) {
        Storage.saveString(config.FIREBASE_CONFIG.notificationTokenStorageKey, token, Device.isRelease)
      }
      messaging().onTokenRefresh(async (deviceToken) => {
        const user: any = await getFirebaseUser()
        const firebaseIdToken = await user.getIdToken()
        onTokenRefresh && onTokenRefresh({ deviceToken, firebaseIdToken })

        Storage.saveString(config.FIREBASE_CONFIG.notificationTokenStorageKey, token, Device.isRelease)
      })

      const user: any = await getFirebaseUser()
      const firebaseIdToken = await user.getIdToken()

      return { deviceToken: token, firebaseToken: firebaseIdToken }
    }
  } catch (error) {
    return { deviceToken: '', firebaseToken: '' }
  }
  return { deviceToken: '', firebaseToken: '' }
}

const onFirebaseNotificationOpenedApp = async () => {
  messaging().onNotificationOpenedApp(() => {
    // navigation.navigate(remoteMessage.data.type)
  })
}

const getInitialFirebaseNotification = async () => {
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        // setInitialRoute(remoteMessage.data.type) // e.g. "Settings"
      }
      // setLoading(false)
    })
}

export const subscribeNotificationTopic = async (topicName: any) => {
  messaging()
    .subscribeToTopic(topicName)
    .then(() => {})
}

export const unsubscribeNotificationTopic = async (topicName: any) => {
  await messaging().unsubscribeFromTopic(topicName)
}

export const addNotificationListener = (listener) => {
  messaging().onMessage(listener)
}

export const initFirebaseMessaging = async (onTokenRefresh?: TokenRefreshCallback) => {

  let subscriptionConfig = config.FIREBASE_CONFIG.defaultTopic
  if (Device.isIOS) subscriptionConfig = config.FIREBASE_CONFIG.defaultIOSTopic
  if (Device.isAndroid) subscriptionConfig = config.FIREBASE_CONFIG.defaultAndroidTopic

  const enabled = await requestUserPermission()
  if (enabled) {
    await subscribeNotificationTopic(subscriptionConfig)
    await getFirebaseNotificationToken(onTokenRefresh)
    await onFirebaseNotificationOpenedApp()
    await getInitialFirebaseNotification()
  }
}
