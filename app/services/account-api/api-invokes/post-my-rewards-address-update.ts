import { config } from '@config'

import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostMyRewardsAddressUpdate implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user account details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.MY_REWARDS_STORE_ADDRESS_UPDATE, payload, {
      baseURL: config.REWARDS_API
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

}
