/*
 * Sign in / out flows for the providers
 *
 * */

import { SignUpCredentials } from './types/sign-up/sign-up-credentials'
import { Observable, of } from 'rxjs'
import { signInMfaRequiredType, SignUpFlowTypes } from './api-types'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT, SERVER_SIGNUP_MFA_REQUIRED } from './config'
import { OauthApiError } from './oauth-errors'
import { API_NOT_IMPLEMENTED, MFA_REQUIRED, SDK_API_UNKOWN_SERVER_ERROR } from './oauth-errors/err-codes'
import { ajax } from 'rxjs/ajax'
import { catchError, map, mergeMap } from 'rxjs/operators'
import { makeFirebaseSession, sendOTP, validateAjaxResp } from './util'
import { MfaChannels } from './types/others/mfa-helper'
import { SignUpProviders } from './types/sign-up/sign-up-providers'
import { SignInProviders } from './types/sign-in/sign-in-providers'
import { config } from '@config'

/**
 * Signs up  the user with the providers info.
 * Makes the Firebase session
 * and updates the context for the react application
 * user will be Authenticated using the Firebase Providers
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
export function signUpProviders(userInfo: SignUpProviders): Observable<SignUpFlowTypes> {
  // check the server support for MFA
  // do a preliminary check on the front END
  if (
    (userInfo.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
    (userInfo.firebase_token && SERVER_MFA_SUPPORT === 'custom')
  ) { throw new OauthApiError(API_NOT_IMPLEMENTED.errCode, API_NOT_IMPLEMENTED.errMessage) }

  // check if server requires MFA for sign up and is not provided, returns the error
  // just a preliminary check saves a network call
  // todo also check the firebase token has phone no as provider
  if (SERVER_SIGNUP_MFA_REQUIRED && !userInfo.custom_mfa && !userInfo.firebase_token) {
    throw new OauthApiError(MFA_REQUIRED.errCode, 'MFA required preliminary check')
  }

  return ajax({
    url: `${config.AUTH_URL}/oauth/user/signup/providers`,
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
        else return of<SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo: { phno: userInfo.phno } })
      }
      // throw the error as is
      throw err
    }),
  )
}

/**
 * Signs in the user with the firebase provider
 * Makes the Firebase session
 * and updates the context for the react application
 *
 * user will be Authenticated using the firebase session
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
export function signInProviders(creds: SignInProviders): Observable<SignUpFlowTypes> {
  // check the server support for MFA
  // do a preliminary check on the front END
  if (
    (creds.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
    (creds.firebase_token && SERVER_MFA_SUPPORT === 'custom')
  ) { throw new OauthApiError(API_NOT_IMPLEMENTED.errCode, API_NOT_IMPLEMENTED.errMessage) }

  return ajax({
    url: `${config.AUTH_URL}/oauth/user/signin/providers`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
    timeout: config.AUTH_API_TIMEOUT,
  }).pipe(
    mergeMap(_ => makeFirebaseSession(validateAjaxResp<string>(_).data)),
    catchError(err => {
      // this is an API error
      // check for the MFA code
      // if yes return {Observable} with value MFA stating we are in MFA flow
      if ('errCode' in err && err.errCode === MFA_REQUIRED.errCode) {
        // get the data from response
        const data: signInMfaRequiredType = err.data

        // check server support for Custom MFA
        // check the default set
        if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
          if (!data) throw new OauthApiError(SDK_API_UNKOWN_SERVER_ERROR, 'Expected User info from server')
          const mfaChannels: MfaChannels = [
            { 'key_type': 'email', key: data.email },
            { 'key_type': 'phno', key: data.phno },
          ]
          // send new observable back to the front en
          return sendOTP({ 'mfa_channels': mfaChannels }).pipe(
            map(_ => ({ 'mfa_flow': 'CUSTOM_MFA', userInfo: data })),
            map(_ => _ as SignUpFlowTypes),
          )
        }
        // server doesn't support custom MFA , or the default is not set to custom
        // we are returning with MFA Flow
        else return of<SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo: data })
      }
      // throw the error as is
      throw err
    }),
  )
}
