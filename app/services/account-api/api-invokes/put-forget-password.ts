import { config } from '@config'

import ApiService from '../network/api-service'
import { AuthResult, BaseApiHandler } from '../network/api-types'
import { API_OK, API_PATH } from '../network/api-constants'

export class PutForgetPassword implements BaseApiHandler {
  /**
   * Function to invoke POST API for Legacy User Activate Send Otp
   */
  async invoke(payload): Promise<AuthResult> {
    const result = await ApiService.getInstance().put(API_PATH.FORGET_PASSWORD, payload, {
      baseURL: config.AUTH_URL,
    })

    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
