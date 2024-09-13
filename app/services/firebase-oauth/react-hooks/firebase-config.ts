import firebaseApp, { ReactNativeFirebase } from '@react-native-firebase/app'
import firebaseAuth, { FirebaseAuthTypes } from '@react-native-firebase/auth'
import { ErrorHandler } from '../../error-handler'

const CHECK_FIREBASE_USER_TIMEOUT = 10000

export const getFirebaseInstance = (): ReactNativeFirebase.Module => firebaseApp

export const getFirebaseCustomClaimsUserId = async (user: FirebaseAuthTypes.User | null): Promise<string | null> => {
  if (!user) return null
  try {
    const idTokenResult = await user.getIdTokenResult()
    return idTokenResult?.claims?.cst_uid?.toString()
  } catch (error) {
    ErrorHandler.log(`getFirebaseCustomClaimsUserId error - ${error}`)
    return null
  }
}

export const getFirebaseCustomClaimsUsername = async (user: FirebaseAuthTypes.User | null): Promise<string | null> => {
  if (!user) return null
  try {
    const idTokenResult: FirebaseAuthTypes.IdTokenResult = await user.getIdTokenResult()
    return idTokenResult?.claims?.cst_uname?.toString()
  } catch (error) {
    ErrorHandler.log(`getFirebaseCustomClaimsUsername error - ${error}`)
    return null
  }
}

export const getFirebaseUser = (): Promise<FirebaseAuthTypes.User | null> => {
  let timeout: ReturnType<typeof setTimeout>
  return new Promise((resolve, reject) => {
    const auth = getFirebaseInstance().auth()
    if (auth?.currentUser) {
      return resolve(auth?.currentUser)
    } else {
      const unsubscribe = getFirebaseInstance().auth().onAuthStateChanged(() => {
        clearTimeout(timeout)
        unsubscribe()
        resolve(getFirebaseInstance().auth().currentUser)
      })
      timeout = setTimeout(() => {
        unsubscribe()
        reject(new Error('Timeout expired while checking FireBase user.'))
      }, CHECK_FIREBASE_USER_TIMEOUT)
    }
  })
}
export const getDecodedToken = (): Promise<FirebaseAuthTypes.IdTokenResult> => new Promise((resolve, reject) => {
  getFirebaseInstance().auth().currentUser?.getIdTokenResult().then((result) => {
    resolve(result)
  }).catch((err) => {
    reject(err)
  })
})

export const initFirebase = (): Promise<null> => new Promise((resolve) => {
  const auth = firebaseAuth()
  auth.onAuthStateChanged(user => {
    getFirebaseCustomClaimsUserId(user)
    resolve(null)
  })
})

export const signOutFirebase = async (): Promise<void> => {
  if (getFirebaseInstance().auth().currentUser) {
    await getFirebaseInstance().auth().signOut()
  }
}
