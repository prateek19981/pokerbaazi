import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { getQueryString, modifyCardsValue } from '@utils'

import { API_PATH } from '../network/api-constants'

export class GetTableHistoryDetail implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_HAND_HISTORY_DETAIL}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { type, hand_detail: handDetail = {} } = response?.data || {}
    const { summary, details } = handDetail || {}
    const summaryList = summary?.map((item) => {
      return {
        userId: item.user_id,
        username: item.username,
        position: item.position,
        winType: item.win_type,
        winLoss: item.win_loss,
        isMuckEnabled: item.is_muck_enabled,
        round: item.round,
        playerCards: modifyCardsValue(item.player_cards || [])
      }
    }) || []

    const { pre_flop: preFlop, flop, turn, river } = details
    const detailList = {}
    Object.entries({ preFlop, flop, turn, river }).forEach((item) => {
      const [key, value] = item
      const usersAction = value?.users_action?.map((item) => {
        return {
          action: item.action,
          bet: item.bet,
          position: item.position,
          username: item.username,
          userId: item.user_id
        }
      }) || []
      detailList[key] = { tableCards: modifyCardsValue(value.table_cards || []), usersAction }
    })
    return { type, summaryList, detailList }
  }
}
