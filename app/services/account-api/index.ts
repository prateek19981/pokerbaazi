import { ApiService } from '@baazi-games/js-api-services'
import { Logger } from '@baazi-games/rn-services-logger'
import { getDecodedToken, getFirebaseUser } from '../firebase-oauth/react-hooks/firebase-config'

export * from '@baazi-games/js-api-services'

const getDecodedTokenResult = async () => {
  try {
    await getDecodedToken()
    return ''
  } catch (error) {
    Logger.log('failed to get decodedToken', error)
    return {}
  }
}

export const getNewFirebaseToken = async () => {
  try {
    const user: any = await getFirebaseUser()
    return await user.getIdToken(true)
  } catch (error) {
    Logger.log('failed to get new firebaseToken', error)
    return ''
  }
}

export const updateFirebaseConfig = () => {
  ApiService.getInstance().firebaseConfig(getDecodedTokenResult, getNewFirebaseToken)
}
