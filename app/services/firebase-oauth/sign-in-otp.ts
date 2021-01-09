/**
 * Sign in using OTP
 *
 */

import { Observable, of } from 'rxjs'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT } from './config'
import { OauthApiError } from './oauth-errors'
import { API_NOT_IMPLEMENTED } from './oauth-errors/err-codes'
import { ajax } from 'rxjs/ajax'
import { map, mergeMap } from 'rxjs/operators'
import { makeFirebaseSession, sendOTP, validateAjaxResp } from './util'
import { SignInOtp } from './types/sign-in/sign-in-otp'
import { MfaChannels } from './types/others/mfa-helper'
import { SignInOTPType } from './api-types'
import { config } from '@config'

/**
 * Starts the whole Process to sign in the user using the OTP
 * Handles the Both flows Custom OTP and firebase OTP
 *
 * Firebase Flow
 * checks if firebase flow is supported ,returns firebase mfa required status
 *
 * Custom Flow
 *  Sends the OTP to the user , if user not found returns user not found error ,
 *  else returns function to be called with MFA
 *
 *
 * once logs in makes firebase session
 *
 * @param phno to Login user from
 *
 * @return {observable(function)} function to Sign in via MFA code received by the user
 * */
export function sendOtp(phno: string): Observable<SignInOTPType> {
  // check server support for Custom MFA
  // check the default set
  if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
    const mfaChannels: MfaChannels = [{ 'key_type': 'phno', 'key': phno }]
    return sendOTP({ 'mfa_channels': mfaChannels }).pipe(
      map(_ => ({
        "mfa_flow": 'CUSTOM_MFA',
      })),
    )
  } else {
    // server doesn't support custom MFA , or the default is not set to custom
    // we are returning with MFA Flow
    return of({
      "mfa_flow": 'FIREBASE_MFA',
    })
  }
}

/**
 * Signs in the user with the OTP
 *
 * Makes the Firebase session
 * and updates the context for the react application
 *
 * user will be Authenticated using the OTP
 *
 *
 * if server supports both , defaults to the DEFAULT_MFA value
 *
 * If server doesnt support the firebase MFA , and firebase object is present throws as error
 *
 * todo add all the possible errors list here which can be thrown by the  API call here
 * @param {SignInOtp|string} signInOtp
 *
 * @return {Observable<boolean>}
 * */
export function signInOtp(signInOtp: SignInOtp) {
  // check the server support for MFA
  // do a preliminary check on the front END
  if (
    (signInOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
    (signInOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')
  ) { throw new OauthApiError(API_NOT_IMPLEMENTED.errCode, `${API_NOT_IMPLEMENTED.errMessage}, Preliminary check`) }

  return ajax({
    url: `${config.AUTH_URL}/oauth/user/signin/otp`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(signInOtp),
    timeout: config.AUTH_API_TIMEOUT,
  }).pipe(mergeMap(_ => makeFirebaseSession(validateAjaxResp<string>(_).data)))
}
