import firebaseApp from '@react-native-firebase/app'
import firebaseAuth from '@react-native-firebase/auth'
import { Platform } from 'react-native'
import * as ApiConstants from '../../account-api/network/api-constants'
import { ObjectInterface } from '../../account-api/network/api-types'

const CHECK_FIREBASE_USER_TIMEOUT = 10000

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
  let timeout
  return new Promise((resolve, reject) => {
    const unsubscribe = getFirebaseInstance().auth().onAuthStateChanged(() => {
      clearTimeout(timeout)
      unsubscribe()
      resolve(getFirebaseInstance().auth().currentUser)
    })
    timeout = setTimeout(() => {
      unsubscribe()
      reject(new Error('Timeout expired while checking FireBase user.'))
    }, CHECK_FIREBASE_USER_TIMEOUT)
  })
}
export const getDecodedToken: any = () => {
  return new Promise((resolve, reject) => {
    getFirebaseInstance().auth().currentUser.getIdTokenResult().then((result) => {
      resolve(result)
    }).catch((err) => {
      reject(err)
    })
  })
}

export async function initFirebase(config) {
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

export async function signOutFirebase() {
  if (getFirebaseInstance().auth().currentUser) {
    await getFirebaseInstance().auth().signOut()
  }
}
