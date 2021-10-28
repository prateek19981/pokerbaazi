import ApiService from '../network/api-service'
import { AuthResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH, AUTH_API_TIMEOUT } from '../network/api-constants'
import { config } from '@config'

export class PostLegacyUserActivateUpdate implements BaseApiHandler {
  /**
   * Function to invoke POST API for Legacy User Activate Send Otp
   */
  async invoke(payload): Promise<AuthResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.UPDATE_LEGACY_USER}`, payload, {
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
