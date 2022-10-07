import analytics from '@react-native-firebase/analytics'
import { Device } from '@baazi-games/rn-utils-device'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

import { config } from '@config'

import { Storage } from '../storage'
import { Sentry } from '../../services/sentry'
import { convertValuesToString, parseString } from '../helper'
import { TRACK_EVENTS } from './events'
import { SignInMethods } from '../oauth-constants'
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
    eventName = eventName + (Device.isProd ? '' : '_fe')
    await analytics().logEvent(eventName, data)

  } catch (e) {
    Sentry.log(`trackCustomEventFirebase: ${e}, Tried user: ${JSON.stringify({ authDetails, eventName, eventData })}`)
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
    await analytics().logSignUp({ method: parseString(method), ...eventData })
  } catch (e) {
    Sentry.log(`Exception in trackEventFirebaseRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }

  trackCustomEventFirebase(TRACK_EVENTS.SIGNUP_SUCCESS, { username, userId, isLoggedIn: true }, eventData)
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

  let eventMethod = ''

  if (method === SignInMethods.SignInPhoneNumber) eventMethod = 'signInPhoneNumber'
  else if (method === SignInMethods.SignInCredentials) eventMethod = 'signInEmail'
  else if (method === SignInMethods.SignUpNormal) eventMethod = 'signUpPhoneNumber'
  else if (method === SignInMethods.SignInTrueCaller) eventMethod = 'signInTrueCaller'

  const eventData = { clicked_item_text: 'Login', clicked_item_section: 'LoginScreen', method: eventMethod }
  trackCustomEventFirebase(TRACK_EVENTS.LOGIN, { userId, isLoggedIn: true }, eventData)

}

export const loadFirebaseMessagingTokenFromAsync = async () => {
  const token = await Storage.loadString(config.FIREBASE_CONFIG.notificationTokenStorageKey, Device.isRelease)
  if (token) return token
  return ''
}

export const trackScreenViewFirebase = (screenView: string) => {
  analytics().logScreenView({ 'screen_name': screenView, 'screen_class': screenView })
}
