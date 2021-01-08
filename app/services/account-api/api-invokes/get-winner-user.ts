import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
import { types } from 'mobx-state-tree'
import { config } from '@config'

export class GetWinnersUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */

  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_WINNERS_DETAIL}?${queryString}`,
      config.ACCOUNT_API,
      this.transformResponse,
    )

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    console.log("userdata", data)
    const winnerUserData = {
      userName: data.username,
      fullName: data.full_name,
      image: data.image,
      location: data.location,
      mobile: data.mobile,
      regDate: data.reg_date,
      totalWinnings: data.total_winnings,
      tournamentsWon: data.tournament_won,
      tournamentsCashed: data.tournament_cashed,
      tournamentsPlayed: data.tournament_played,
      recentAcitivities: data.recent_activities.map((item) => {
        return {
          date: item.date,
          prize: item.prize,
          rank: item.rank,
          tournamentName: item.tournament_name,
        }
      }),
    }
    return { winnerUserData }
  }

}
