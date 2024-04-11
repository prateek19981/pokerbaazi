import firebaseApp from '@react-native-firebase/app'
import firebaseAuth from '@react-native-firebase/auth'
import { ErrorHandler } from '../../error-handler'

const CHECK_FIREBASE_USER_TIMEOUT = 10000

export const getFirebaseInstance = () => firebaseApp

export const getFirebaseCustomClaimsUserId = async (user) => {
  if (!user) return null
  try {
    const idTokenResult = await user.getIdTokenResult()
    return idTokenResult?.claims?.['cst_uid']?.toString()
  } catch (error) {
    ErrorHandler.log(`getFirebaseCustomClaimsUserId error - ${error}`)
    return null
  }
}

export const getFirebaseCustomClaimsUsername = async (user) => {
  if (!user) return null
  try {
    const idTokenResult = await user.getIdTokenResult()
    return idTokenResult?.claims?.['cst_uname']?.toString()
  } catch (error) {
    ErrorHandler.log(`getFirebaseCustomClaimsUsername error - ${error}`)
    return null
  }
}

export function getFirebaseUser () {
  let timeout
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
export const getDecodedToken: any = () => {
  return new Promise((resolve, reject) => {
    getFirebaseInstance().auth().currentUser?.getIdTokenResult().then((result) => {
      resolve(result)
    }).catch((err) => {
      reject(err)
    })
  })
}

export async function initFirebase() {
  return new Promise((resolve) => {
    const auth = firebaseAuth()
    auth.onAuthStateChanged(user => {
      getFirebaseCustomClaimsUserId(user)
      resolve(null)
    })
  })
}

export async function signOutFirebase() {
  if (getFirebaseInstance().auth().currentUser) {
    await getFirebaseInstance().auth().signOut()
  }
}
