/**
 * Todo will be generated from schema , just here for reference
 * */
import { Observable } from "rxjs"
import { Extras } from "./types/custom-schemas/extras-props"
import { ActivateLegacyReponse } from './types/legacy-user/activate-legacy-reponse'

export interface Response<K>{
    'api_version': string;
    'api_code': number;
    'status': "ok"|"not-ok";
    'data': K;
    'errCode': number,
    'errMessage': string
}

/** Type which dictates the structure for the response
 * during the sign in and MFA is required bt the end points */
export type signInMfaRequiredType = {
    'email'?: string,
    'phno': {
        'number': number,
        'country_code': string
    }
}

export type SignUpFlowTypes = boolean|{'mfa_flow': "CUSTOM_MFA"|"FIREBASE_MFA", userInfo?: signInMfaRequiredType|ActivateLegacyReponse, legacyUser?: boolean} | {customToken: string, status: boolean}

export type ActivateLegacyUserStatus = boolean|{initStatus: 'INIT_SUCCESS', userInfo: ActivateLegacyReponse}|{'mfa_flow': "CUSTOM_MFA"|"FIREBASE_MFA", userInfo?: ActivateLegacyReponse} | {customToken: string, status: boolean}

/**
 * Sign in via OTP type
 * */
export type SignInOTPType = {'mfa_flow': "CUSTOM_MFA"|"FIREBASE_MFA", signIn?: (code: string, extras?: Extras) => Observable<boolean>}
