/**
 * Provides util functions for the stores modules
 *
 * @author rachit kalra [Rachit.kalra@outlook.com]
 */

import { Response } from './api-types'
import { SUPPORTED_API_CODE_MAX, SUPPORTED_API_CODE_MIN } from './config'
import { OauthApiError } from './oauth-errors'
import { SDK_API_UNKOWN_SERVER_ERROR, SDK_API_VERSION_NOT_SUPPORTED, SDK_ERROR_CODE } from './oauth-errors/err-codes'
import { ajax, AjaxResponse } from 'rxjs/ajax'
import { from, Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { SendOtp } from './types/others/send-otp'
import { getFirebaseInstance } from './react-hooks/firebase-config'
import { config } from '@config'
import { AUTH_API_TIMEOUT } from '../account-api/network/api-constants'

/**
 *
 * Checks the common things from the reposne a
 * checks the following
 *  [*] check if the API version is supported
 *  [*] check Status is Ok, return the response
 *  [*] if status is not-ok ,Error code must be present
 *  [*] throw the Error is Error Code is found , Logs the error
 * */
export function validateReponse<K>(resp: Response<K>): Response<K> {
  // check for the api version
  if (!(resp.api_code <= SUPPORTED_API_CODE_MAX && resp.api_code >= SUPPORTED_API_CODE_MIN)) {
    throw new OauthApiError(
      SDK_API_VERSION_NOT_SUPPORTED,
      `API VERSION not supported ${resp.api_code}, should be <=${SUPPORTED_API_CODE_MAX} and >=${SUPPORTED_API_CODE_MIN}`,
    )
  }

  // check for the API status
  if (resp.status === 'ok') return resp
  else {
    if (resp.errCode) {
      throw new OauthApiError(resp.errCode, resp.errMessage, resp.data)
    } else throw new OauthApiError(SDK_API_UNKOWN_SERVER_ERROR, resp.errMessage)
  }
}

/**
 * validate the ajax response from the AJAX calls
 * uses validateResponse inside
 **/
export function validateAjaxResp<K>(resp: AjaxResponse): Response<K> {
  if (resp.status !== 200) throw new OauthApiError(SDK_ERROR_CODE, `status code not 200, statusCode:${resp.status}`)
  if (!resp.response) throw new OauthApiError(SDK_ERROR_CODE, `Response Not present `)

  return validateReponse<K>(resp.response)
}

/**
 * Makes the firebase session from the custom token
 * Updates the react Context
 * */
export const makeFirebaseSession = function(customToken: string) {
  return from(getFirebaseInstance().auth().signInWithCustomToken(customToken)).pipe(
    map((session: any) => {
      const { user } = session
      return !!user
    }),
  )
}

/**
 * Sends the OTP to the user on their device on the given channel
 * checks the request type and change the base URl
 * if Makes a Firebase anon user, to secure the server call and limit it
 * TODO: this is temp will implement a more sophisticated OAUTH protocol later
 *
 * @param {SendOtpSignUp|SendOtpSignIn} request depends on isProtected , if yes request should be SendOtpSignIN
 *  else SignOtpSignUp
 * @param {boolean} isProtected calls appropriate endpoint , should be true for sign in flow and false for sign up flow
 * */
export function sendOTP(request: SendOtp, isProtected = true): Observable<boolean> {
  let contextUrl
  if (isProtected) contextUrl = '/oauth/user/send-otp-protected'
  else {
    contextUrl = '/oauth/user/send-otp'
    // make the firebase anon token here
  }
  return ajax({
    url: `${config.AUTH_URL}${contextUrl}`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
    timeout: AUTH_API_TIMEOUT,
  }).pipe(map(_ => !!validateAjaxResp<null>(_)))
}
