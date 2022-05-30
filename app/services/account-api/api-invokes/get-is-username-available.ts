import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetIsUsernameAvailable implements BaseApiHandler {
  /**
   * Function to invoke POST API to check if username is valid
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryString = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.IS_USERNAME_AVAILABLE}?${queryString}`, {
      baseURL: config.ACCOUNT_API
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
