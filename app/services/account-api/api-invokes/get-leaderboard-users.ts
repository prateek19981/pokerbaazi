import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
import { types } from 'mobx-state-tree'
import { config } from '@config'

export class GetLeaderBoardUsers implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_LEADERBOARD_USERS}?${queryString}`,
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
    const { users, current_user: currentUser } = data
    const currentUserData = {
      rank: currentUser.rank,
      fullName: currentUser.full_name,
      img: currentUser.img,
      mobile: currentUser.mobile,
      location: currentUser.location,
      regDate: currentUser.reg_date,
      gameName: currentUser.game_name,
      totalWinnings: currentUser.total_winnings,
      tournamentsWon: currentUser.tournaments_won,
      tournamentsCashed: currentUser.tournaments_cashed,
      tournamentsPlayed: currentUser.tournaments_played,
      username: currentUser.username,
      points: currentUser.points,
      prize: currentUser.prize,
    } || null
    // const currentUserData = {}
    const topUsers = {}

    const userList = users.map(item => {

      if (item.rank === "1" || item.rank === "2" || item.rank === "3") {
        topUsers[`rank${item.rank}`] = {
          rank: item.rank,
          fullName: item.full_name,
          img: item.img,
          mobile: item.mobile,
          location: item.location,
          regDate: item.reg_date,
          gameName: item.game_name,
          totalWinnings: item.total_winnings,
          tournamentsWon: item.tournaments_won,
          tournamentsCashed: item.tournaments_cashed,
          tournamentsPlayed: item.tournaments_played,
          username: item.username,
          points: item.points,
          prize: item.prize,
        }
      }
      return {
        rank: item.rank,
        fullName: item.full_name,
        img: item.img,
        mobile: item.mobile,
        location: item.location,
        regDate: item.reg_date,
        gameName: item.game_name,
        totalWinnings: item.total_winnings,
        tournamentsWon: item.tournaments_won,
        tournamentsCashed: item.tournaments_cashed,
        tournamentsPlayed: item.tournaments_played,
        username: item.username,
        points: item.points,
        prize: item.prize,
      }
    })
    return { userList, currentUserData, topUsers }
  }

}
