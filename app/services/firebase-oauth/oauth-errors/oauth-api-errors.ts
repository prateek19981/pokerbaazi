/**
 * Hosts the interface and the class implementation for the oauth api errors
 *
 * @author Rachit.Kalra [rachit.kalra@outlook.com]
 * */

/**
 * Structure for the Oauth error codes
 * */
export interface Errs {
  errCode: number
  errMessage?: string
  data?: any
}

/**
 * Helper Error class provides the types to the Oauth APi error
 * */
export class OauthApiError extends Error implements Errs {
  errCode: number
  errMessage?: string
  data?: any
  constructor(errCode: number, errMessage: string, data?: any) {
    super()
    this.errCode = errCode
    this.errMessage = errMessage
    this.data = data
  }
}
