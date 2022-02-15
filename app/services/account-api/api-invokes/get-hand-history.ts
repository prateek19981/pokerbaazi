import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { getQueryString, modifyCardsValue } from '@utils'

import { API_PATH } from '../network/api-constants'

export class GetHandHistory implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_HAND_HISTORY}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { hands_list: handList, tournament_detail: tournamentDetail, total_records: totalRecords } = response?.data || {}
    const hands = handList.map((hand) => {
      const {
        hand_id: handId,
        player_cards: playerCards,
        start_datetime: startDateTime,
        table_cards: tableCards,
        table_rit: tableRit,
        table_rit_cards: tableRitCards,
        win_loss: winLoss,
      } = hand
      return {
        handId,
        startDateTime,
        tableRit,
        winLoss,
        playerCards: modifyCardsValue(playerCards),
        tableCards: modifyCardsValue(tableCards),
        tableRitCards: modifyCardsValue(tableRitCards),
      }
    })
    const {
      blinds,
      buy_in: buyIn,
      game_type: gameType,
      minigames_type_id: miniGamesTypeId,
      start_datetime: startDateTime,
      tournament_name: tournamentName,
      win_loss: winLoss,
      tour_type_id: tourTypeId,
      rank
    } = tournamentDetail
    return { totalRecords, blinds, buyIn, gameType, miniGamesTypeId, startDateTime, tournamentName, winLoss, hands, rank, tourTypeId }
  }
}
