import { GENERAL_ERROR_CODES } from './api-error-code'

import { TOKEN_ERROR_CODES } from './api-constants'

export interface ERRORMSG {
  kind: string;
  errorMsg: string;
}

export class APIError extends Error {
  code: number

  constructor(message, code) {
    super(message)
    this.name = 'APIError'
    this.code = code
  }
}

export type GeneralApiProblem = ERRORMSG;

/**
 * Attempts to get a common cause of problems from an account-api-invokes response.
 * @param response The account-api-invokes response.
 */
export function getGeneralApiProblem(data): GeneralApiProblem {
  if (data instanceof Error) {
    // This is an exception object. No need to handle this.
    throw new APIError(data.message, 0)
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
  throw new APIError(message || details, code)
}
