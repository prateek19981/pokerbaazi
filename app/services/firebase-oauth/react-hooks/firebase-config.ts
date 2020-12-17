import { FIREBASE_CONFIG } from '../config'
import { Device } from '@utils'

const firebaseAppName = 'POKERBAAZI_AUTH'

let firebaseApp
let firebaseAuth
if (Device.isExpo) {
  firebaseApp = require('firebase')
  firebaseAuth = require('firebase').auth
} else {
  firebaseApp = require('@react-native-firebase/app').default
  firebaseAuth = require('@react-native-firebase/auth').default
}

/**
 * return custom claims user id from idTokenResult
 **/
export const getFirebaseCustomClaimsUserId = async (user) => {
  if (!user) return null
  const idTokenResult = await user.getIdTokenResult()
  return idTokenResult?.claims?.['cst_uid']?.toString()
}

export const getFirebaseAuthInstance = () => {
  if (Device.isExpo) {
    const alreadyIntializedInstance = firebaseApp?.apps.find(app => app.name === firebaseAppName)
    if (alreadyIntializedInstance) {
      return alreadyIntializedInstance
    }
    return firebaseApp.initializeApp(FIREBASE_CONFIG, firebaseAppName)
  }
  return firebaseApp
}

export function initFirebase() {
  return new Promise((resolve, reject) => {
    let firebaseApp
    try {
      firebaseApp = getFirebaseAuthInstance()
    } catch (error) {
      reject(error)
    }

    let auth
    if (Device.isExpo) {
      auth = firebaseApp.auth()
    } else {
      auth = firebaseAuth()
    }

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
