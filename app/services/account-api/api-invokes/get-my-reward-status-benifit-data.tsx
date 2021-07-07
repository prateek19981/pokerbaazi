import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getDeepClone } from '../../../utils/helper'

export class GetMyRewardStatusBenifitData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   */
  async invoke(params): Promise<DefaultResult> {
    const queryString = `userId=${params.userId}`
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_STATUS_BENIFITS}?${queryString}`, {
      baseURL: 'https://virtserver.swaggerhub.com/moonshinetech/BaaziRewards/1',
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
