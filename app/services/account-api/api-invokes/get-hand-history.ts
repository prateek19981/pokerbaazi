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
    const result = {
      hands: [],
      totalRecords: 0,
      blinds: null,
      buyIn: null,
      gameType: null,
      miniGamesTypeId: null,
      startDateTime: null,
      tournamentName: null,
      winLoss: null,
      rank: null,
      tourTypeId: null,
      bigBlind: null,
      smallBlind: null,
      tableRit: false,
      gameName: ''
    }
    if (response?.data) {

      const tournamentDetail = response.data.tournament_detail
      if (tournamentDetail) {
        result.blinds = tournamentDetail.blinds
        result.buyIn = tournamentDetail.buy_in
        result.gameType = tournamentDetail.game_type
        result.miniGamesTypeId = tournamentDetail.minigames_type_id
        result.startDateTime = tournamentDetail.start_datetime
        result.tournamentName = tournamentDetail.tournament_name
        result.winLoss = tournamentDetail.win_loss
        result.tourTypeId = tournamentDetail.tour_type_id
        result.rank = tournamentDetail.rank
        result.gameName = tournamentDetail.game_name
      }

      const [smallBlind, bigBlind] = (result.blinds || '').toString().split('/')

      result.totalRecords = response.data.total_records || 0
      result.smallBlind = smallBlind
      result.bigBlind = bigBlind
      result.hands = response.data.hands_list.map((hand) => {
        result.tableRit = hand.table_rit
        return {
          blinds: response.data.tournament_detail?.blinds,
          bigBlind: hand.big_blind || !result.tournamentName ? bigBlind : null,
          smallBlind: hand.small_blind || !result.tournamentName ? smallBlind : null,
          handId: hand.hand_id,
          startDateTime: hand.start_datetime,
          tableRit: hand.table_rit,
          winLoss: hand.win_loss,
          playerCards: modifyCardsValue(hand.player_cards),
          tableCards: modifyCardsValue(hand.table_cards),
          tableRitCards: modifyCardsValue(hand.table_rit_cards),
        }
      })

    }
    return result
  }
}
