import { Logger } from '@baazi-games/rn-services-logger'
import { FirebaseAuthTypes } from '@react-native-firebase/auth'
import { getDecodedToken, getFirebaseUser } from '../firebase-oauth/react-hooks/firebase-config'

export * from '@baazi-games/js-api-services'

export const getDecodedTokenResult = async (): Promise<FirebaseAuthTypes.IdTokenResult | ObjectType> => {
  try {
    return await getDecodedToken()
  } catch (error) {
    Logger.log('failed to get decodedToken', error)
    return {}
  }
}

export const getNewFirebaseToken = async (forceRefresh = true): Promise<string> => {
  try {
    const user: FirebaseAuthTypes.User | null = await getFirebaseUser()
    if (user) {
      return await user.getIdToken(forceRefresh)
    }
    return ''
  } catch (error) {
    Logger.log('failed to get new firebaseToken', error)
    return ''
  }
}

export const shouldRefreshToken = async (): Promise<boolean> => {
  const { issuedAtTime, expirationTime } = await getDecodedToken()
  const expiryTime =
    new Date(expirationTime || '').getTime() -
    new Date(issuedAtTime || '').getTime()
  return expiryTime < 60 * 1000
}
