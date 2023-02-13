import axios from 'axios'
import { Device } from '@baazi-games/rn-utils-device'

import { ERROR_CODES, GENERAL_ERROR_CODES, TOKEN_ERROR_CODES } from './api-error-code'

export interface ERROR_MSG {
  kind: string;
  errorMsg: string;
}

export class APIError extends Error {
  code: number

  constructor(message : string, code? : number) {
    super(message)
    this.name = 'APIError'
    this.code = code || ERROR_CODES.CUSTOM_API_DEFAULT_ERROR
  }

  toString() {
    return `${this.name} - ${this.code} - ${this.message}`
  }
}

export type GeneralApiProblem = ERROR_MSG;

/**
 * Attempts to get a common cause of problems from an account-api-invokes response.
 * @param response The account-api-invokes response.
 */
export function getGeneralApiProblem(data): GeneralApiProblem {
  const requestUrl = Device.isRelease ? '' : ` - ${data?.config?.baseURL || ''}${data?.config?.url}`

  if (axios.isCancel(data)) {
    throw new APIError(
      `Unable to connect to the internet. Please check your internet connection - ${Date.now()}${requestUrl}`,
      ERROR_CODES.CUSTOM_API_TIMEOUT_ERROR
    )
  } else if (data instanceof Error) {
    // This is an exception object. No need to handle this.
    throw new APIError(
      `${data.message}${requestUrl}`,
      ERROR_CODES.CUSTOM_API_DEFAULT_ERROR
    )
  }

  const { error } = data || {}
  const { code, message, details } = (error && (error[0] || error)) || data
  if (GENERAL_ERROR_CODES.includes(code)) {
    // TODO: Show Notification Toast
    // rootStore.toastStore.showToast(message)
  }
  if (TOKEN_ERROR_CODES.includes(code)) {
    // TODO: Logout the user
    // rootStore.userStore.setAuthenticated(false)
  }
  throw new APIError((message || details) + requestUrl, code)
}
