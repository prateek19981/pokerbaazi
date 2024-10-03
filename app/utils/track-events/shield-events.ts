import { Logger } from '@services'
import { Shield } from '../../services/shield-io'

export const trackEventShieldLogin = async (userId: string, username: string, method: string, _user: ObjectType, deviceParams: ObjectType) => {
  try {
    await Shield.sendShieldAttributes('LOGIN', userId, username, method, deviceParams)
  } catch (e) {
    Logger.error(`Exception in trackEventShieldLogin: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`, e)
  }
}

export const trackEventShieldRegistration = async (userId: string, username: string, _signUpCode: string, method: string, deviceParams: ObjectType) => {
  try {
    await Shield.sendShieldAttributes('REGISTER', userId, username, method, deviceParams)
  } catch (e) {
    Logger.error(`Exception in trackEventShieldRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`, e)
  }
}
