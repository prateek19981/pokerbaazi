import analytics from '@react-native-firebase/analytics'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

import { config } from '@config'

import { Storage } from '@baazi-games/rn-utils-storage'
import { Sentry } from '@services'
import { convertValuesToString, parseString } from '../helper'
import { TRACK_EVENTS } from './events'
import { getCommonParams } from '../oauth-params'

export const getAppInstanceId = async () => {
  return await analytics().getAppInstanceId()
}

export const setFireBaseUserProperty = (key, value) => {
  return analytics().setUserProperty(key, String(value))
}

export const trackCustomEventFirebase = async (eventName = 'customEvent', authDetails: any, eventData: any = {}) => {
  const deviceParams = await getCommonParams()
  try {
    const data = {
      ...convertValuesToString(eventData),
      ...convertValuesToString(deviceParams),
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

export const trackCustomEventFirebaseWithJustEventData = async (eventName = 'customEvent', authDetails: any, eventData: any = {}) => {
  try {
    const data = convertValuesToString(eventData)
    if (authDetails?.userId) {
      analytics().setUserId(parseString((authDetails.userId)))
    }
    await analytics().logEvent(eventName, data)

  } catch (e) {
    Sentry.log(`trackCustomEventFirebaseWithJustEventData: ${e}, Tried user: ${JSON.stringify({ authDetails, eventName, eventData })}`)
  }
}

export const trackEventFirebasePurchase = async (authDetails:any, transactionId:string, amount:number, depositCode:string) => {
  try {
    await analytics().logPurchase({
      currency: 'INR',
      coupon: depositCode || '',
      transaction_id: transactionId || '',
      value: amount || 0
    })
  } catch (e) {}
}

export const trackEventFirebaseRegistration = async (userId, username, signUpCode, method, deviceParams, screenId) => {
  const eventData = { clicked_item_text: '', clicked_item_section: screenId, invite_code_used: !!signUpCode || '', invite_code: signUpCode }
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logSignUp({ method: parseString(method) })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }

  trackCustomEventFirebase(TRACK_EVENTS.SIGNUP_SUCCESS, { username, userId, isLoggedIn: true }, { method: parseString(method), ...eventData })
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

  const eventData = { clicked_item_text: 'Login', clicked_item_section: 'LoginScreen', method }
  trackCustomEventFirebase(TRACK_EVENTS.LOGIN, { userId, isLoggedIn: true }, eventData)

}

export const loadFirebaseMessagingTokenFromAsync = async () => {
  const token = await Storage.loadString(config.FIREBASE_CONFIG.notificationTokenStorageKey)
  if (token) return token
  return ''
}

export const trackScreenViewFirebase = (screenView: string) => {
  analytics().logScreenView({ 'screen_name': screenView, 'screen_class': screenView })
}
