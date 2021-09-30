/* eslint-disable camelcase */
import * as ApiConstants from './api-constants'

export interface User {
  profileDetails: {};
  userDetails: {
    balance: number;
    profileCompleteness: number;
    profileUrl: string;
    skillLevel: string;
    skillReward: string;
    userName: string;
  };
}

export interface BaseApiHandler {
  invoke: (payload: any) => Promise<any>;
  formatRequest?: (request: any) => any;
  formatResponse?: (response: any) => any;
}

export interface ObjectInterface {
  [key: string]: any;
}
export interface Response<K>{
  'api_version': string;
  'api_code': number;
  'status': "ok"|"not-ok";
  'data': K;
  'errCode': number,
  'errMessage': string
}
export type APIResult = { kind: ApiConstants.API_TYPE_OK; msg: ObjectInterface };
export type GetUserResult = { kind: ApiConstants.API_TYPE_OK; user: User };
export type DefaultResult = { kind: ApiConstants.API_TYPE_OK; msg: '' };
export type AuthResult = { kind: ApiConstants.API_TYPE_OK; msg: Response<string> };

export type UserExistsResponse = {
  kind: ApiConstants.API_TYPE_OK;
  exists: false;
  authType: [];
};

export type UserRegisterResponse = { kind: ApiConstants.API_TYPE_OK; response: '' };

export type UserRegisterRequest = {
  email: string;
  f_auth?: string; // TODO: need to be removed
  g_auth?: string; // TODO: need to be removed
  mobile: string;
  password: string;
  signup_code: string;
  username: string;
  firebase_id: string;
  firebase_auth: string;
  fingerprint_id: string;
};

export enum UserLoginType {
  Username = 'username',
  Email = 'email',
  Mobile = 'mobile',
  FBAuth = 'fb_auth',
  GAuth = 'g_auth',
  GameEngine = 'game_engine',
}

export type UserLoginRequest = {
  auth_token?: string;
  firebase_id?: string;
  type: UserLoginType;
  uuid: string;
  fingerprint_id: string;
  app_type: string;
  device_type: string;
};

export type UserLoginResponse = {
  kind: ApiConstants.API_TYPE_OK;
  firebaseId: string;
  authType: [];
  authToken: string;
};

export enum AuthType {
  OTP = 'otp_token',
  Password = 'password',
}

export type ChangePasswordRequest = {
  uuid: string;
  password: string;
  auth_type: AuthType;
  auth_token: string;
  firebase_id?: string;
  fingerprint_id?: string;
  os?: string;
  browser_name?: string;
  branch_fingerprint_id?: string;
  screen_size?: string;
};

export type ChangePasswordResponse = { kind: ApiConstants.API_TYPE_OK; msg: {} };

export type UserCrendentialsResponse = {
  kind: ApiConstants.API_TYPE_OK;
  data: {
    firebaseId?: string;
    emailMask?: string;
    mobileMask?: string;
  };
};

export type TwoStepVerificationStatusResponse = {
  kind: ApiConstants.API_TYPE_OK;
  status: boolean;
};

export type TwoStepVerificationStatusRequest = {
  status: boolean;
  otp: number
};
