import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, UserExistsResponse } from '../network/api-types'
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
    const summaryList = summary.map((item, index) => {
      const { position, username, player_cards: playerCards, win_type: winType, win_loss: winLoss, is_muck_enabled: isMuckEnabled, round } = item
      return { position, username, winType, winLoss, playerCards: modifyCardsValue(playerCards || []), isMuckEnabled, round }
    })
    const { pre_flop: preFlop, flop, turn, river } = details
    const detailList = {}
    Object.entries({ preFlop, flop, turn, river }).map((item) => {
      const [key, value] = item
      const { table_cards: tableCards, users_action: usersAction } = value
      detailList[key] = { tableCards: modifyCardsValue(tableCards || []), usersAction }
    })
    return { type, summaryList, detailList }
  }
}
