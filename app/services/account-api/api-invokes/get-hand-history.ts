import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, UserExistsResponse } from '../network/api-types'
import { getQueryString, modifyCardsValue } from '@utils'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetHandHistory implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_HAND_HISTORY}?${queryString}`,
      config.ACCOUNT_API,
      this.transformResponse
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { hands_list: handList, tournament_detail: tournamentDetail, total_records: totalRecords } = response?.data || {}
    const hands = handList.map((hand, index) => {
      const {
        hand_id: handId,
        player_cards: playerCards,
        start_datetime: startDateTime,
        table_cards: tableCards,
        table_rit: tableRit,
        table_rit_cards: tableRitCards,
        win_loss: winLoss
      } = hand
      return {
        handId,
        startDateTime,
        tableRit,
        winLoss,
        playerCards: modifyCardsValue(playerCards),
        tableCards: modifyCardsValue(tableCards),
        tableRitCards: modifyCardsValue(tableRitCards)
      }
    })
    const {
      blinds,
      buy_in: buyIn,
      game_type: gameType,
      minigames_type_id: minigamesTypeId,
      start_datetime: startDateTime,
      tournament_name: tournamentName,
      win_loss: winLoss,
      rank
    } = tournamentDetail
    return { totalRecords, blinds, buyIn, gameType, minigamesTypeId, startDateTime, tournamentName, winLoss, hands, rank }
  }
}
