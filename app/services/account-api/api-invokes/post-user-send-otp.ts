import ApiService from '../network/api-service'
import { AuthResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH, AUTH_API_TIMEOUT } from '../network/api-constants'
import { config } from '@config'

export class PostUserSendOTP implements BaseApiHandler {
  /**
   * Function to invoke POST API for User Send OTP
   */
  async invoke(payload): Promise<AuthResult> {
    const { body, isProtected } = payload;
    const contextUrl = isProtected ? API_PATH.USER_SEND_OTP_PROTECTED: API_PATH.USER_SEND_OTP;
    const result = await ApiService.getInstance().post(`${contextUrl}`, body, {
      baseURL: config.AUTH_URL,
      extras: {
        timeout: AUTH_API_TIMEOUT,
      }
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
