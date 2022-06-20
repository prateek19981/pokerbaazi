import { getQueryString } from '@utils'
import { config } from '@config'

import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'
import { API_PATH } from '../network/api-constants'

export class GetMyRewardsHistoryTransactions implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   * @param params
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_HISTORY_TRANSACTIONS}?${queryString}`, {
      baseURL: config.REWARDS_API,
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
        diamond = null,
        level_change_status: levelChangeStatus = '',
        month = '',
        new_level: newLevel = '',
        title = '',
        txn_id: txnId = '',
        txn_type: txnType = '',
        current_level: currentLevel = '',
        week_end: weekEnd = '',
        week_start: weekStart = '',
        reward_type: rewardType = '',
        date_time: dateTime = '',
        diamond_consumed: diamondConsumed = null,
        redemption_type: redemptionType = '',
      } = obj
      transactionsList.push({ diamond, levelChangeStatus, month, newLevel, title, txnId, txnType, currentLevel, weekEnd, weekStart, rewardType, dateTime, diamondConsumed, redemptionType })
    }

    return { transactionsList, totalRecords: response.data.total_records }
  }
}
