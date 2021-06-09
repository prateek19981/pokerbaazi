/**
 * Provides the functionality and API calls to the back end server
 * */
import { Observable, of } from 'rxjs'
import { ajax } from 'rxjs/ajax'
import { map, mergeMap } from 'rxjs/operators'
import { makeFirebaseSession, validateAjaxResp } from './util'
import { ActivateLegacy } from './types/legacy-user/acitvate-legacy'
import { ActivateLegacyReponse } from './types/legacy-user/activate-legacy-reponse'
import { ActivateSendOtp } from './types/legacy-user/activate-send-otp'
import { ActivateUpdate } from './types/legacy-user/activate-update'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT } from './config'
import { ActivateLegacyUserStatus, SignUpFlowTypes } from './api-types'
import { config } from '@config'
import { UpdatePass } from './types/legacy-user/update-pass'
import { ChangePassword } from './types/legacy-user/change-password'
import { ForgetPassword } from './types/legacy-user/forget-password'

export function sendOtpActivateLegacyUser(creds: ActivateSendOtp): Observable<ActivateLegacyUserStatus> {
  if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
    return ajax({
      url: `${config.AUTH_URL}/oauth/activate/send_otp`,
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(creds),
    }).pipe(
      map(_ => !!validateAjaxResp<null>(_)),
      map(_ => ({ 'mfa_flow': 'CUSTOM_MFA' }))
    )
  } else {
    return of<ActivateLegacyUserStatus>({ 'mfa_flow': 'FIREBASE_MFA' })
  }
}

export function initActivateLegacyUser(creds: ActivateLegacy): Observable<ActivateLegacyReponse> {

  return ajax({
    url: `${config.AUTH_URL}/oauth/activate/init`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(creds),
  }).pipe(
    map(_ => validateAjaxResp<ActivateLegacyReponse>(_).data),
  )
}

export function updateActivateLegacyUser(creds: ActivateUpdate): Observable<ActivateLegacyUserStatus> {

  return ajax({
    url: `${config.AUTH_URL}/oauth/activate/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  }).pipe(
    mergeMap(_ => makeFirebaseSession(validateAjaxResp<string>(_).data)),
  )
}

export function updatePassword(creds: UpdatePass): Observable<boolean> {

  return ajax({
    url: `${config.AUTH_URL}/oauth/activate/update_pass`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  }).pipe(map(_ => !!validateAjaxResp<null>(_)))
}

export function forgetPassword(creds: ForgetPassword): Observable<boolean> {

  return ajax({
    url: `${config.AUTH_URL}/oauth/activate/forget-password`,
    method: 'put',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  }).pipe(map(_ => !!validateAjaxResp<null>(_)))
}

export function changePassword(creds: ChangePassword): Observable<boolean> {

  return ajax({
    url: `${config.AUTH_URL}/oauth/activate/change-password`,
    method: 'put',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  }).pipe(map(_ => !!validateAjaxResp<null>(_)))
}
