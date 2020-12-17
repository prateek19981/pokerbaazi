/**
 * common error codes
 * Please do not change this file
 * This is replicated from backend server
 * */
import { Errs } from './oauth-api-errors'

// SDK specific Errors
// from the namespace 1000
export const SDK_ERROR_CODE = 1000
export const SDK_API_VERSION_NOT_SUPPORTED = 1001
// when no error code is received from the server
export const SDK_API_UNKOWN_SERVER_ERROR = 1002

export const MFA_REQUIRED: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 100,
    },
    errMessage: {
      writable: false,
      value: `User MFA Required`,
    },
  },
)

export const MFA_FAILED: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 101,
    },
    errMessage: {
      writable: false,
      value: `User MFA Failed`,
    },
  },
)

export const CUSTOM_OTP_ERROR: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 102,
    },
    errMessage: {
      writable: false,
      value: `ERROR_SENDING_CUSTOM_OTP`,
    },
  },
)

export const FIREBASE_TOKEN_EXPIRED: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 103,
    },
    errMessage: {
      writable: false,
      value: `FIREBASE_TOKEN_EXPIRED`,
    },
  },
)

export const USER_NOT_FOUND: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 120,
    },
    errMessage: {
      writable: false,
      value: `USER_NOT_FOUND`,
    },
  },
)

export const MULTIPLE_USER_FOUND: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 121,
    },
    errMessage: {
      writable: false,
      value: `MULTIPLE_USER_FOUND`,
    },
  },
)

export const USER_ALREADY_EXIST: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 122,
    },
    errMessage: {
      writable: false,
      value: `USER_ALREADY_EXIST`,
    },
  },
)

export const API_NOT_IMPLEMENTED: Errs = Object.defineProperties(
  {},
  {
    errCode: {
      writable: false,
      value: 50,
    },
    errMessage: {
      writable: false,
      value: `API_NOT_IMPLEMENTED`,
    },
  },
)

export const ContextParamValidationError = 4050
