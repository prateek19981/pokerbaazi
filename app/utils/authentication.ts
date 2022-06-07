import { getFirebaseCustomClaimsUserId, getFirebaseCustomClaimsUsername, getFirebaseUser, } from '../services/firebase-oauth/react-hooks/firebase-config'
import { TRACK_EVENTS, trackCustomEvent, trackEventLogin, trackEventRegistration, trackEventCleverTap } from './track-events'
import { translate } from '@translate'

export const addRegisterEvent = async (method, signUpCode = '', screenId?) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventRegistration(gameUserId, gameUsername, user, signUpCode, translate(method))
  trackEventCleverTap(TRACK_EVENTS.COMPLETE_REGISTRATION,
    {
      username: gameUsername,
      userId: gameUserId,
      isLoggedIn: true
    }
  )
  trackCustomEvent(
    TRACK_EVENTS.SIGN_UP,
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
}

export const addLoginEvent = async (method) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventLogin(gameUserId, gameUsername, user, translate(method))
  let eventMethod = ""
  switch (method) {
    case 'signUpInMethods.signInPhoneNumber':
      eventMethod = "signInPhoneNumber"
      break
    case 'signUpInMethods.signInCredentials':
      eventMethod = "signInEmail"
      break
    case 'signUpInMethods.signUpNormal':
      eventMethod = "signUpPhoneNumber"
      break
    case 'signUpInMethods.signInTrueCaller':
      eventMethod = 'signInTrueCaller'
      break
  }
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
}
