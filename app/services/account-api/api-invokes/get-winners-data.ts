import { APIResult, BaseApiHandler } from '../network/api-types'
import ApiService from '../network/api-service'

import { getAvatarId, getQueryString, modifyCardsValue } from '@utils'

import { API_OK, API_PATH } from '../network/api-constants'

export class GetWinnersData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */

  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)

    const response = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_WINNERS_DETAIL}?${queryString}`, {
      transformResponse: this.transformResponse
    })

    const { data = {}, kind = '' } = response
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(response)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    const winnerUsersData = {}
    data.forEach(winnerData => {

      const parsedWinnerData: any = {
        userName: winnerData.username,
        fullName: winnerData.full_name,
        image: getAvatarId(winnerData.image || 0),
        location: winnerData.location || "-",
        mobile: (!winnerData.mobile || winnerData.mobile === "xxxxxx") ? "99xxxxxx71" : winnerData.mobile,
        regDate: winnerData.reg_date || "-",
        totalWinnings: winnerData.total_winnings || 0,
        tournamentsWon: winnerData.tournament_won || 0,
        tournamentsCashed: winnerData.tournament_cashed || 0,
        tournamentsPlayed: winnerData.tournament_played || 0,
        lastUpdated: {
          tournament_lifetime_details: 0,
          recent_activities: 0,
          top_scores: 0,
          top_scores_cash: 0
        }
      }

      if ('tournament_played' in winnerData) {
        parsedWinnerData.lastUpdated.tournament_lifetime_details = Date.now()
      }

      if (winnerData.recent_activities) {

        parsedWinnerData.recentActivities = winnerData.recent_activities.map((item) => {
          return {
            date: item.date,
            prize: item.prize,
            rank: item.rank,
            tournamentName: item.tournament_name,
            prizeCoinTypeId: item.prize_coin_type_id || 1,
            lastUpdated: Date.now()
          }
        })
        parsedWinnerData.lastUpdated.recent_activities = Date.now()
      }

      if (winnerData.top_scores) {
        parsedWinnerData.topScores = winnerData.top_scores?.map((item) => {
          return {
            date: item.date,
            prize: item.prize,
            rank: item.rank,
            tournamentName: item.tournament_name,
            prizeCoinTypeId: item.prize_coin_type_id || 1,
          }
        })
        parsedWinnerData.lastUpdated.top_scores = Date.now()
      }

      if (winnerData.top_scores_cash) {
        parsedWinnerData.topScoresCash = winnerData.top_scores_cash?.map((item) => {
          const playerCards = item.player_cards ? item.player_cards.split(',') : []
          const tableCards = item.table_cards && item.table_cards[0] ? item.table_cards[0].split(',') : []
          const tableCardsRIT = item.table_cards && item.table_cards[1] ? item.table_cards[1].split(',') : []

          return {
            bigBlind: item.big_blind,
            win: item.win,
            tableCards: modifyCardsValue(tableCards),
            tableCardsRIT: modifyCardsValue(tableCardsRIT),
            isRIT: item.is_rit_game || false,
            playerCards: modifyCardsValue(playerCards),
            winType: item.win_type,
            winResultType: item.win_result_type,
            date: item.created_at,
          }
        })
        parsedWinnerData.lastUpdated.top_scores_cash = Date.now()
      }

      winnerUsersData[winnerData.user_id] = parsedWinnerData

    })
    return { winnerUsersData }
  }

}
