import { translate } from '@translate'

import { getFirebaseCustomClaimsUserId, getFirebaseCustomClaimsUsername, getFirebaseUser, } from '../services/firebase-oauth/react-hooks/firebase-config'
import { trackEventLogin, trackEventRegistration } from './track-events'

export const addRegisterEvent = async (method, signUpCode = '', screenId?) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventRegistration(gameUserId, gameUsername, user, signUpCode, translate(method), screenId)
}

export const addLoginEvent = async (method) => {
  const user = await getFirebaseUser()
  const gameUserId = await getFirebaseCustomClaimsUserId(user)
  const gameUsername = await getFirebaseCustomClaimsUsername(user)
  trackEventLogin(gameUserId, gameUsername, user, translate(method))
}
