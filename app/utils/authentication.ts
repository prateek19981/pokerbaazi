import { getFirebaseCustomClaimsUserId, getFirebaseCustomClaimsUsername, getFirebaseUser, } from '../services/firebase-oauth/react-hooks/firebase-config'
import { trackEventLogin, trackEventRegistration } from './track-events'
import { translate } from '@translate'

export const getLoginMethod = (provider) => {
  if (provider === 'facebook') {
    return 'signUpInMethods.socialFacebook'
  } else if (provider === 'google') {
    return 'signUpInMethods.socialGoogle'
  } else if (provider === 'apple') {
    return 'signUpInMethods.socialApple'
  }
  return ''
}

export const addRegisterEvent = async (method, signUpCode = '') => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventRegistration(gameUserId, gameUsername, user, signUpCode, translate(method))
}

export const addLoginEvent = async (method) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventLogin(gameUserId, gameUsername, user, translate(method))
}
