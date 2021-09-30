import ApiService from '../network/api-service'
import { AuthResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH, AUTH_API_TIMEOUT } from '../network/api-constants'
import { config } from '@config'

export class PostUserSigninCreds implements BaseApiHandler {
  /**
   * Function to invoke POST API for User Sign-in Credentials
   */
  async invoke(payload): Promise<AuthResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.USER_SIGNIN_CREDS}`, payload, {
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
