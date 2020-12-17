/**
 * App which provides the front end SDK with initialization params
 *
 * Need to be aware about the configuration server supports to make the whole process seamless and efficient
 * */

export const BASE_URL = 'http://nextgenapi.alphabetabox.com'

// MAX API version supported by the front SDK
export const SUPPORTED_API_CODE_MIN = process.env.SUPPORTED_API_CODE_MIN || 0
export const SUPPORTED_API_CODE_MAX = process.env.SUPPORTED_API_CODE_MAX || 0

// SERVER MFA SUPPORTED by the server
export const SERVER_MFA_SUPPORT: 'firebase' | 'custom' | 'both' = 'both'

// if both MFA are supported by server SDK will go with as the following for the MFA
export const DEFAULT_MFA: 'firebase' | 'custom' = 'custom'

// Sign up MFA required for server
export const SERVER_SIGNUP_MFA_REQUIRED = true

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDUfKNKiwgAmnj5VNe1TBiT64heClStJsc",
  authDomain: "pokerbaazi-qa.firebaseapp.com",
  databaseURL: "https://pokerbaazi-qa.firebaseio.com",
  projectId: "pokerbaazi-qa",
  storageBucket: "pokerbaazi-qa.appspot.com",
  messagingSenderId: "88513268070",
  appId: "1:88513268070:web:5b440f66f7858f5753a0a7",
  measurementId: "G-GLXN097XM7"
}
