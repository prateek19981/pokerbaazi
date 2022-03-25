import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getAvatarIcon, getQueryString, modifyCardsValue } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

const cache = {}
const CACHE_AGE = 20 * 60

export class GetWinnersUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */

  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)

    const cachedData = cache[queryString]
    if (cachedData && (Date.now() - cachedData.cachedTime) / 1000 < CACHE_AGE) {
      return { kind: cachedData.kind, msg: cachedData.msg }
    } else {
      const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_WINNERS_DETAIL}?${queryString}`, {
        transformResponse: this.transformResponse
      })

      const { data = {}, kind = '' } = result
      if (kind === API_OK) {
        cache[queryString] = { kind: 'ok', msg: data, cachedTime: Date.now() }
        return { kind, msg: data }
      } else {
        throw new Error(result)
      }
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    let mobile = data.mobile || "99xxxxxx71"
    if (mobile === "xxxxxx") mobile = "99xxxxxx71"
    const winnerUserData = {
      userName: data.username,
      fullName: data.full_name,
      image: getAvatarIcon(data.image || 0),
      location: data.location || "-",
      mobile: mobile,
      regDate: data.reg_date || "-",
      totalWinnings: data.total_winnings || 0,
      tournamentsWon: data.tournament_won || 0,
      tournamentsCashed: data.tournament_cashed || 0,
      tournamentsPlayed: data.tournament_played || 0,
      recentActivities: data.recent_activities?.map((item) => {
        return {
          date: item.date,
          prize: item.prize,
          rank: item.rank,
          tournamentName: item.tournament_name,
          prizeCoinTypeId: item.prize_coin_type_id || 1
        }
      }) || [],
      topScores: data.top_scores?.map((item) => {
        return {
          date: item.date,
          prize: item.prize,
          rank: item.rank,
          tournamentName: item.tournament_name,
          prizeCoinTypeId: item.prize_coin_type_id || 1
        }
      }) || [],
      topScoresCash: data.top_scores_cash?.map((item) => {
        const playerCards = item.player_cards ? item.player_cards.split(",") : []
        const tableCards = item.table_cards && item.table_cards[0] ? item.table_cards[0].split(",") : []
        const tableCardsRIT = item.table_cards && item.table_cards[1] ? item.table_cards[1].split(",") : []

        return {
          miniGamesTypeId: item.mini_game_type_id,
          smallBlind: item.small_blind,
          bigBlind: item.big_blind,
          potAmount: item.pot_amount,
          stake: item.stake,
          win: item.win,
          profit: item.profit,
          tableCards: modifyCardsValue(tableCards),
          tableCardsRIT: modifyCardsValue(tableCardsRIT),
          isRIT: item.is_rit_game || false,
          playerCards: modifyCardsValue(playerCards),
          winType: item.win_type,
          winResultType: item.win_result_type,
          date: item.created_at,
        }
      }) || []
    }
    return { winnerUserData }
  }

}
