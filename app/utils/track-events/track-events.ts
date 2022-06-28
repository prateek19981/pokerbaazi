import { getCommonParams } from '../oauth-params'
import { trackEventBranchLogin, trackEventBranchRegistration } from './branch-events'
import { trackCustomEventFirebase, trackEventFirebaseLogin, trackEventFirebaseRegistration, trackScreenViewFirebase } from './firebase-events'
import { trackEventShieldLogin, trackEventShieldRegistration } from './shield-events'
import { trackEventCleverTapOnBoard, trackEventCleverTapRegistration } from './clervertap-events'
import { trackCustomEventFB } from './facebook-events'
import { TRACK_EVENTS } from './events'

export const trackEventRegistration = async (userId, username, user, signUpCode = '', method = '') => {
  const deviceParams = await getCommonParams()
  trackEventBranchRegistration(userId, username, signUpCode, method, deviceParams)
  trackEventFirebaseRegistration(userId, username, signUpCode, method, deviceParams)
  trackEventShieldRegistration(userId, username, signUpCode, method, deviceParams)
  trackEventCleverTapRegistration(userId, username, user, signUpCode)
  trackCustomEventFB(TRACK_EVENTS.REGISTRATION, { userNickname: username, userId })
}

export const trackEventLogin = async (userId, username, user, method) => {
  const deviceParams = await getCommonParams()
  trackEventBranchLogin(userId, username, method, user, deviceParams)
  trackEventFirebaseLogin(userId, username, method, user, deviceParams)
  trackEventShieldLogin(userId, username, method, user, deviceParams)
  trackEventCleverTapOnBoard(userId, username, user)
}

export const trackCustomEvent = (eventName: string, authDetails: any, eventData: any = {}) => {
  trackCustomEventFirebase(authDetails, eventName, eventData)
}

export const trackScreenView = (screenView: string) => {
  trackScreenViewFirebase(screenView)
}
