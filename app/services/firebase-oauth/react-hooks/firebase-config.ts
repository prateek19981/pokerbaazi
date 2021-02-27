import firebaseApp from '@react-native-firebase/app'
import firebaseAuth from '@react-native-firebase/auth'
import { Platform } from 'react-native'

const SECONDARY_NAME = "SECONDARY_APP"
export const isSecondaryFirebase = () => firebaseApp.apps.length > 1

export function initializeSecondaryFirebase(credentials) {
  return !isSecondaryFirebase() && firebaseApp.initializeApp(credentials, { name: SECONDARY_NAME })
}
export async function deleteSecondaryFirebase() {
  return isSecondaryFirebase() && firebaseApp.app(SECONDARY_NAME).delete()
}

export function getFirebaseInstance() {
  return isSecondaryFirebase() ? firebaseApp.app(SECONDARY_NAME) : firebaseApp
}

export const getFirebaseCustomClaimsUserId = async (user) => {
  if (!user) return null
  const idTokenResult = await user.getIdTokenResult()
  return idTokenResult?.claims?.['cst_uid']?.toString()
}

export const getFirebaseCustomClaimsUsername = async (user) => {
  if (!user) return null
  const idTokenResult = await user.getIdTokenResult()
  return idTokenResult?.claims?.['cst_uname']?.toString()
}

export function getFirebaseUser () {
  return new Promise((resolve, reject) => {
    const unsubscribe = getFirebaseInstance().auth().onAuthStateChanged(() => {
      unsubscribe()
      resolve(getFirebaseInstance().auth().currentUser)
    })
  })
}

export async function initFirebase(config) {
  const FIREBASE_CONFIG = Platform.select({
    android: config.FIREBASE_CONFIG_ANDROID,
    ios: config.FIREBASE_CONFIG_IOS,
  })

  if (config.AUTH_ENV === 'qa') {
    try {
      await initializeSecondaryFirebase(FIREBASE_CONFIG)
    } catch (err) {
      console.log('Initialize Secondary Firebase:', err)
    }
  } else {
    await deleteSecondaryFirebase()
  }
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
