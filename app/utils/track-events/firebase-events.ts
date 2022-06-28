import analytics from '@react-native-firebase/analytics'
import { Device } from '@baazi-games/rn-utils-device'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

import { config } from '@config'

import { Storage } from '../storage'
import { Sentry } from '../../services/sentry'
import { parseString } from '../helper'

export const getAppInstanceId = async () => {
  return await analytics().getAppInstanceId()
}

export const trackEventFirebaseRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logSignUp({ method: parseString(method) })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

export const trackEventFirebaseLogin = async (userId, username, method, user, deviceParams) => {
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logLogin({ method: parseString(method) })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

export const loadFirebaseMessagingTokenFromAsync = async () => {
  const token = await Storage.loadString(config.FIREBASE_CONFIG.notificationTokenStorageKey, Device.isRelease)
  if (token) return token
  return ""
}

export const trackCustomEventFirebase = async (authDetails: any, eventName = "customEvent", eventData: any = {}) => {
  try {
    const data = {
      ...eventData,
      app_instance_id: await getAppInstanceId(),
      user_ID: parseString((authDetails?.userId)),
      user_login_status: parseString(!!authDetails.isLoggedIn),
      user_registration_status: parseString(!!authDetails.isLoggedIn),
      hit_timestamp: parseString(getFormattedDate(Date.now(), DATE_FORMAT.E_LLL_dd_yyyy_HH_mm_ss_z))
    }

    if (authDetails?.userId) {
      analytics().setUserId(parseString((authDetails.userId)))
    }
    await analytics().logEvent(eventName, data)

  } catch (e) {
    Sentry.log(`trackCustomEventFirebase: ${e}, Tried user: ${JSON.stringify({ authDetails, eventName, eventData })}`)
  }
}

export const trackScreenViewFirebase = (screenView: string) => {
  analytics().logScreenView({ 'screen_name': screenView, 'screen_class': screenView })
}
