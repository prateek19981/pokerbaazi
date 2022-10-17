import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'
import { config } from '@config'

export class GetFtdBonusLedger implements BaseApiHandler {
  async invoke(payload): Promise<DefaultResult> {
    const queryString = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.FTD_BONUS_LEDGER}?${queryString}`, {
      baseURL: config.ACCOUNT_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    const { list, total_records: totalRecords } = response?.data || {}
    if (list?.length) {
      response.data.list = list.map(item => {
        return ({
          gameType: item.game_type,
          blinds: item.blinds,
          buyIn: item.buy_in,
          unlockedBonus: item.unlocked_bonus,
          date: item.date
        })
      })
    }
    response.data = { list: response.data.list, totalRecords }
    return response
  }
}
