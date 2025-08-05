import analytics from '@react-native-firebase/analytics'
import { DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'

import { Logger, ServerTime } from '@services'
import { convertValuesToString, parseString } from '../helper'
import { TRACK_EVENTS } from './events'
import { getCommonParams } from '../oauth-params'
import type { AuthStore } from '../../models/root-store/auth-store'

export const getAppInstanceId = async (): Promise<string | null> => await analytics().getAppInstanceId()

export const setFireBaseUserProperty = (key: string, value: string): Promise<void> => analytics().setUserProperty(key, String(value))

export const trackCustomEventFirebase = async (eventName: string, authDetails: UserType | AuthStore, eventData: ObjectType = {}): Promise<void> => {
  Logger.log(`FirebaseEvents::trackCustomEventFirebase - eventName: ${eventName}`)
  const deviceParams = await getCommonParams()
  const currTime = ServerTime.getInstance().getCurrentTime()

  try {
    const data = {
      ...convertValuesToString(eventData),
      ...convertValuesToString(deviceParams),
      app_instance_id: await getAppInstanceId(),
      user_ID: parseString((authDetails?.userId)),
      user_login_status: parseString(authDetails.isLoggedIn),
      user_registration_status: parseString(authDetails.isLoggedIn),
      hit_timestamp: parseString(getFormattedDate(currTime, DATE_FORMAT.E_LLL_dd_yyyy_HH_mm_ss_z))
    }

    if (authDetails?.userId) {
      analytics().setUserId(parseString((authDetails.userId)))
    }
    await analytics().logEvent(eventName, data)

  } catch (error) {
    Logger.error(`FirebaseEvents::trackCustomEventFirebase - eventName: ${eventName}`, error)
  }
}

export const trackCustomEventFirebaseWithJustEventData = async (eventName: string, authDetails: UserType, eventData: ObjectType = {}): Promise<void> => {
  Logger.log(`FirebaseEvents::trackCustomEventFirebaseWithJustEventData - eventName: ${eventName}`)
  try {
    const data = convertValuesToString(eventData)
    if (authDetails?.userId) {
      analytics().setUserId(parseString((authDetails.userId)))
    }
    await analytics().logEvent(eventName, data)

  } catch (error) {
    Logger.error(`FirebaseEvents::trackCustomEventFirebaseWithJustEventData - eventName: ${eventName}`, error)
  }
}

export const trackEventFirebasePurchase = async (transactionId: string, amount: number, depositCode: string): Promise<void> => {
  Logger.log(`FirebaseEvents::trackEventFirebasePurchase - transactionId: ${transactionId}, amount: ${amount}, depositCode: ${depositCode}`)
  try {
    await analytics().logPurchase({
      currency: 'INR',
      coupon: depositCode || '',
      transaction_id: transactionId || '',
      value: amount || 0
    })
  } catch (error) {
    Logger.error(`FirebaseEvents::trackEventFirebasePurchase - transactionId: ${transactionId}, amount: ${amount}, depositCode: ${depositCode}`, error)
  }
}

export const trackEventFirebaseRegistration = async (userId: string, username: string, signUpCode: string, method: string, deviceParams: ObjectType, screenId: string): Promise<void> => {
  Logger.log(`FirebaseEvents::trackEventFirebaseRegistration - userId: ${userId}, username: ${username}`)
  const eventData = { clicked_item_text: '', clicked_item_section: screenId, invite_code_used: !!signUpCode || '', invite_code: signUpCode }
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logSignUp({ method: parseString(method) })
  } catch (error) {
    Logger.error(`FirebaseEvents::trackEventFirebaseRegistration - userId: ${userId}, username: ${username}, signUpCode: ${signUpCode}`, error)
  }

  trackCustomEventFirebase(TRACK_EVENTS.SIGNUP_SUCCESS, { username, userId, isLoggedIn: true }, { method: parseString(method), ...eventData })
}

export const trackEventFirebaseLogin = async (userId: string, username: string, method: string): Promise<void> => {
  Logger.log(`FirebaseEvents::trackEventFirebaseRegistration - userId: ${userId}, username: ${username}`)
  try {
    if (userId) {
      await analytics().setUserId(parseString(userId))
    }
    await analytics().logLogin({ method: parseString(method) })
  } catch (error) {
    Logger.error(`FirebaseEvents::trackEventFirebaseLogin - userId: ${userId}, username: ${username}`, error)
  }

  const eventData = { clicked_item_text: 'Login', clicked_item_section: 'LoginScreen', method }
  trackCustomEventFirebase(TRACK_EVENTS.LOGIN, { userId, username, isLoggedIn: true }, eventData)
}

export const trackScreenViewFirebase = (screenView: string): void => {
  Logger.log(`FirebaseEvents::trackScreenViewFirebase - screenView: ${screenView}`)
  analytics().logScreenView({ 'screen_name': screenView, 'screen_class': screenView })
}
