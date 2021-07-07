import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetMyRewardsHistoryTransacations implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_HISTORY_TRANSACTIONS}?${queryString}`, {
      baseURL: 'https://virtserver.swaggerhub.com/moonshinetech/BaaziRewards/1',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const transactionsList = []
    for (const obj of response.data.list) {
      const {
        txn_id: txnId,
        date,
        txn_type: txnType,
        title,
        redemption_type: redemptionType,
        diamond_consumed: diamondConsumed
      } = obj
      transactionsList.push({ txnId, date, txnType, title, redemptionType, diamondConsumed })
    }

    return { transactionsList, totalRecords: response.data.total_Records }
  }
}
