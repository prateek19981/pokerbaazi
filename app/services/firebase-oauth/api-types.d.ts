/**
 * Todo will be generated from schema , just here for reference
 * */

export interface Response<K> {
  'api_version': string
  'api_code': number
  'status': 'ok' | 'not-ok'
  'data': K
  'errCode': number
  'errMessage': string
}

/** Type which dictates the structure for the response
 * during the sign in and MFA is required bt the end points */
export type signInMfaRequiredType = {
  email?: string
  phno: string
}

export type SignUpFlowTypes = boolean | { 'mfa_flow': 'CUSTOM_MFA' | 'FIREBASE_MFA'; userInfo?: signInMfaRequiredType }

/**
 * Sign in via OTP type
 * */
export type SignInOTPType = { 'mfa_flow': 'CUSTOM_MFA' | 'FIREBASE_MFA' }
