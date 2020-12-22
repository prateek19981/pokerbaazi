/**
 * App which provides the front end SDK with initialization params
 *
 * Need to be aware about the configuration server supports to make the whole process seamless and efficient
 * */

// MAX API version supported by the front SDK
export const SUPPORTED_API_CODE_MIN = process.env.SUPPORTED_API_CODE_MIN || 0
export const SUPPORTED_API_CODE_MAX = process.env.SUPPORTED_API_CODE_MAX || 0

// SERVER MFA SUPPORTED by the server
export const SERVER_MFA_SUPPORT: 'firebase' | 'custom' | 'both' = 'both'

// if both MFA are supported by server SDK will go with as the following for the MFA
export const DEFAULT_MFA: 'firebase' | 'custom' = 'custom'

// Sign up MFA required for server
export const SERVER_SIGNUP_MFA_REQUIRED = true
