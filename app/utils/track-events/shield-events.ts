import { Sentry } from '../../services/sentry'
import { Shield } from '../../services/shield-io'

export const trackEventShieldLogin = async (userId, username, method, user, deviceParams) => {
  try {
    await Shield.sendShieldAttributes("LOGIN", userId, username, method, deviceParams)
  } catch (e) {
    Sentry.log(`Exception in trackEventShieldLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}

export const trackEventShieldRegistration = async (userId, username, signUpCode, method, deviceParams) => {
  try {
    await Shield.sendShieldAttributes("REGISTER", userId, username, method, deviceParams)
  } catch (e) {
    Sentry.log(`Exception in trackEventShieldRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}
