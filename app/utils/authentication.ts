import { translate } from '@translate'

import { getFirebaseCustomClaimsUserId, getFirebaseCustomClaimsUsername, getFirebaseUser, } from '../services/firebase-oauth/react-hooks/firebase-config'
import { TRACK_EVENTS, trackCustomEvent, trackEventLogin, trackEventRegistration, trackEventCleverTap } from './track-events'
import { SignInMethods } from './oauth-constants'

export const addRegisterEvent = async (method, signUpCode = '', screenId?) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventRegistration(gameUserId, gameUsername, user, signUpCode, translate(method))
  trackCustomEvent(
    TRACK_EVENTS.SIGNUP_SUCCESS,
    {
      username: gameUsername,
      userId: gameUserId,
      isLoggedIn: true
    },
    {
      clicked_item_text: '',
      clicked_item_section: screenId,
      invite_code_used: !!signUpCode || "",
      invite_code: signUpCode
    }
  )

  if (method === SignInMethods.SignInTrueCaller) {
    trackEventCleverTap(TRACK_EVENTS.TRUECALLER_SIGNUP_SUCCESSFUL, { userNickname: gameUsername, userId: gameUserId })
  }

}

export const addLoginEvent = async (method) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventLogin(gameUserId, gameUsername, user, translate(method))

  let eventMethod = ""

  if (method === SignInMethods.SignInPhoneNumber) eventMethod = "signInPhoneNumber"
  else if (method === SignInMethods.SignInCredentials) eventMethod = "signInEmail"
  else if (method === SignInMethods.SignUpNormal) eventMethod = "signUpPhoneNumber"
  else if (method === SignInMethods.SignInTrueCaller) eventMethod = "signInTrueCaller"

  trackCustomEvent(
    TRACK_EVENTS.LOGIN,
    {
      userId: gameUserId,
      isLoggedIn: true
    },
    {
      clicked_item_text: 'Login',
      clicked_item_section: 'LoginScreen',
      method: eventMethod,
    }
  )

  if (method === SignInMethods.SignInTrueCaller) {
    trackEventCleverTap(TRACK_EVENTS.TRUECALLER_LOGIN_SUCCESSFUL, { userNickname: gameUsername, userId: gameUserId })
  }

}
