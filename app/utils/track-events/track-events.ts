import { translate } from '@translate'

import { getCommonParams } from '../oauth-params'
import { trackEventBranchLogin, trackEventBranchRegistration } from './branch-events'
import { trackEventFirebaseLogin, trackEventFirebaseRegistration, trackScreenViewFirebase } from './firebase-events'
import { trackEventShieldLogin, trackEventShieldRegistration } from './shield-events'
import { trackEventCleverTap, trackEventCleverTapOnBoard, trackEventCleverTapRegistration } from './clervertap-events'
import { trackCustomEventFB } from './facebook-events'
import { TRACK_EVENTS } from './events'
import { SignInMethods } from '../oauth-constants'
import { crashlyticsRegistration } from './crashlytics-events'

export const trackScreenView = (screenView: string): void => {
  screenView && trackScreenViewFirebase(screenView.trim())
}

export const trackEventRegistration = async (userId: string, username: string, user: any, signUpCode = '', method = '', screenId = ''): Promise<void> => {
  const deviceParams = await getCommonParams()
  trackEventBranchRegistration(userId, username, signUpCode, method, deviceParams)
  trackEventFirebaseRegistration(userId, username, signUpCode, method, deviceParams, screenId)
  trackEventShieldRegistration(userId, username, signUpCode, method, deviceParams)
  trackEventCleverTapRegistration(userId, username, user, signUpCode, method, deviceParams)
  trackCustomEventFB(TRACK_EVENTS.REGISTRATION, { userNickname: username, userId })

  if (method === translate(SignInMethods.SignInTrueCaller)) {
    trackEventCleverTap(TRACK_EVENTS.TRUECALLER_SIGNUP_SUCCESSFUL, { userNickname: username, userId, isLoggedIn: true })
  }
  crashlyticsRegistration(userId, username, method, deviceParams)
}

export const trackEventLogin = async (userId: string, username: string, user: any, method: string): Promise<void> => {
  const deviceParams = await getCommonParams()
  trackEventShieldLogin(userId, username, method, user, deviceParams)
  trackEventCleverTapOnBoard(userId, username, user, deviceParams)
  if (method === translate(SignInMethods.AutoLogin)) {
    trackEventCleverTap(
      TRACK_EVENTS.AUTO_LOGIN,
      { userNickname: username, userId },
      {
        LOGIN_VIA_CHANNEL: method,
        USERID: userId,
        USERNAME: username
      }
    )
    return
  }
  trackEventBranchLogin(userId, username, method, user, deviceParams)
  trackEventFirebaseLogin(userId, username, method)
  trackEventCleverTap(
    TRACK_EVENTS.LOGIN,
    { userNickname: username, userId },
    {
      LOGIN_VIA_CHANNEL: method,
      USERID: userId,
      USERNAME: username
    },
    false
  )
  crashlyticsRegistration(userId, username, method, deviceParams)
}
