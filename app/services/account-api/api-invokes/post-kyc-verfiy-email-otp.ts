/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostKycVerifyEmailOtp implements BaseApiHandler {
  /**
   * Function to invoke POST API to verify email
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.USER_VERIFY_EMAIL, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
