/**
 * Provides the functionality and API calls to the back end server
 * */
import { Observable, of } from 'rxjs'
import { ajax } from 'rxjs/ajax'
import { catchError, map, mergeMap } from 'rxjs/operators'
import { OauthApiError } from './oauth-errors'
import { makeFirebaseSession, sendOTP, validateAjaxResp } from './util'
import { API_NOT_IMPLEMENTED, MFA_REQUIRED, SDK_API_UNKOWN_SERVER_ERROR } from './oauth-errors/err-codes'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT, SERVER_SIGNUP_MFA_REQUIRED } from './config'
import { config } from '@config'

/* ----
 * import the types
 * --- */
import { CheckUser } from './types/others/check-user'
import { SignInCredentials } from './types/sign-in/sign-in-credentials'
import { SignUpCredentials } from './types/sign-up/sign-up-credentials'
import { MfaChannels } from './types/others/mfa-helper'
import { signInMfaRequiredType, SignUpFlowTypes } from './api-types'

/**
 * Signs in the user with the credentials
 * Makes the Firebase session
 * and updates the context for the react application
 *
 * user will be Authenticated using the Credentials
 *
 * If Mfa is required by the process, returns MFA as Observable value
 * Automatically sends the OTP to the user, if server supports custom MFA is supported
 *
 * if server supports both , defaults to the DEFAULT_MFA value
 *
 * If server doesnt support the firebase MFA , and firebase object is present throws as error
 *
 * todo add all the possible errors list here which can be thrown by the  API call here
 * @param {SignInCredentials} creds
 *
 * @return {Observable<boolean>}
 * */
export function signInCreds(creds: SignInCredentials): Observable<SignUpFlowTypes> {
  // check the server support for MFA
  // do a preliminary check on the front END
  if (
    (creds.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
    (creds.firebase_token && SERVER_MFA_SUPPORT === 'custom')
  ) {
    throw new OauthApiError(API_NOT_IMPLEMENTED.errCode, API_NOT_IMPLEMENTED.errMessage)
  }
  return ajax({
    url: `${config.AUTH_URL}/oauth/user/signin/creds`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
    timeout: config.AUTH_API_TIMEOUT,
  }).pipe(
    mergeMap(_ => makeFirebaseSession(validateAjaxResp<string>(_).data)),
    catchError((err, obc) => {
      // this is an API error
      // check for the MFA code
      // if yes return {Observable} with value MFA stating we are in MFA flow
      if ('errCode' in err && err.errCode === MFA_REQUIRED.errCode) {
        // get the userInfo from response
        const userInfo: signInMfaRequiredType = err.data
        // check server support for Custom MFA
        // check the default set
        if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
          if (!userInfo) throw new OauthApiError(SDK_API_UNKOWN_SERVER_ERROR, 'Expected user info from server')
          const mfaChannels: MfaChannels = [
            { 'key_type': 'email', 'key': userInfo.email },
            { 'key_type': 'phno', 'key': userInfo.phno },
          ]
          // send new observable back to the front en
          return sendOTP({ 'mfa_channels': mfaChannels }).pipe(
            map(_ => ({ 'mfa_flow': 'CUSTOM_MFA', userInfo })),
            map(_ => _ as SignUpFlowTypes),
          )
        }
        // server doesn't support custom MFA , or the default is not set to custom
        // we are returning with MFA Flow
        else return of<SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo })
      }
      // throw the error as is
      throw err
    }),
  )
}

/**
 * Signs up  the user with the credentials info.
 * Makes the Firebase session
 * and updates the context for the react application
 * user will be Authenticated using the Credentials
 *
 * If Mfa is required by the process, returns MFA as Observable value
 * Automatically sends the OTP to the user, if server supports custom MFA is supported
 *
 * if server supports both , defaults to the DEFAULT_MFA value
 *
 * If server doesnt support the firebase MFA , and firebase object is present throws as error
 *
 * If SERVER_SIGNUP_MFA_REQUIRED is true and is no MFA detials provided throws an error MFA required
 *
 * todo add all the possible errors list here which can be thrown by the  API call here
 * @param {SignUpCredentials} userInfo
 *
 * @return {Observable<boolean>}
 * */
export function signUpCreds(userInfo: SignUpCredentials): Observable<SignUpFlowTypes> {
  // check the server support for MFA
  // do a preliminary check on the front END
  if (
    (SERVER_SIGNUP_MFA_REQUIRED && userInfo.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
    (userInfo.firebase_token && SERVER_MFA_SUPPORT === 'custom')
  ) { throw new OauthApiError(API_NOT_IMPLEMENTED.errCode, API_NOT_IMPLEMENTED.errMessage) }

  return ajax({
    url: `${config.AUTH_URL}/oauth/user/signup/creds`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userInfo),
    timeout: config.AUTH_API_TIMEOUT,
  }).pipe(
    mergeMap(_ => makeFirebaseSession(validateAjaxResp<string>(_).data)),
    catchError(err => {
      // get the data from response

      // this is an API error
      // check for the MFA code
      // if yes return {Observable} with value MFA stating we are in MFA flow
      if ('errCode' in err && err.errCode === MFA_REQUIRED.errCode) {
        // check server support for Custom MFA
        // check the default set
        if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
          const mfaChannels: MfaChannels = [
            {
              'key': userInfo.phno,
              'key_type': 'phno',
            },
          ]

          // send new observable back to the front en
          return sendOTP({ 'mfa_channels': mfaChannels }, false).pipe(
            map(_ => ({ 'mfa_flow': 'CUSTOM_MFA' })),
            map(_ => _ as SignUpFlowTypes),
          )
        }
        // server doesn't support custom MFA , or the default is not set to custom
        // we are returning with Firebase MFA Flow
        else return of<SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', 'userInfo': { phno: userInfo.phno } })
      }
      // throw the error as is
      throw err
    }),
  )
}

/**
 * Checks the user
 * Reverts with a simple object if found else returns a false
 * returns a error when multiple user are found for the provided keys
 *
 * @experimental
 * @deprecated will be removed from server
 * @param {CheckUser} userKeys  user keys that can be looked
 * */
// export function checkUser(userKeys:CheckUser):Observable<{user_id:string,mfa?:string}|false>{
//     let q = Object.keys(userKeys).map(keys=>`${keys}=${encodeURIComponent(userKeys[keys])}`)
//         .join('&');
//
//     return ajax.getJSON<Response<any>>(`${BASE_URL}/oauth/user/check-user?${q}`)
//         .pipe(map(_=>_.data&& typeof _.data ==="object"?_.data:false))
// }
