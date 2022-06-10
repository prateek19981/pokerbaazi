import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, AUTH_API_TIMEOUT } from '../network/api-constants'
import { getAvatarIcon } from '@utils'
import { config } from '@config'

export class PostSignupBonusCode implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.POST_SIGNUP_BONUS_CODE, payload, {
      baseURL: config.ACCOUNT_API,
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
