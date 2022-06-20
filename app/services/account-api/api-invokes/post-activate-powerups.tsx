import { config } from '@config'
import { getDeepClone } from '@utils'

import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'
import { API_PATH } from '../network/api-constants'

export class PostActivatePowerUps implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(`${API_PATH.MY_REWARDS_ACTIVATE_POWERUPS}`, {}, {
      baseURL: config.REWARDS_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    return getDeepClone(response)
  }
}
