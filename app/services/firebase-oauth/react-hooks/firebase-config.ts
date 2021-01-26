import { config } from '@config'
import { Device } from '@utils'
import firebaseApp from '@react-native-firebase/app'
import firebaseAuth from '@react-native-firebase/auth'

export const getFirebaseCustomClaimsUserId = async (user) => {
  if (!user) return null
  const idTokenResult = await user.getIdTokenResult()
  return idTokenResult?.claims?.['cst_uid']?.toString()
}

export function getFirebaseInstance() {
  return firebaseApp
}

export function initFirebase() {
  return new Promise((resolve, reject) => {
    const auth = firebaseAuth()

    auth.onAuthStateChanged(async (user) => {
      if (user && user.isAnonymous) {
        // user is a anon user
        // used by the SDK to protect some endpoints
        // do nothing
        // console.log("ANon user registered",user);
      } else {
        // Check if user signed in using custom token
        if (await getFirebaseCustomClaimsUserId(user)) {
          resolve(user)
        }
      }
      resolve(null)
    })
  })
}
