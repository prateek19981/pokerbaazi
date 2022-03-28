import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getAvatarIcon, getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetLeaderboardUsers implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const isCash = params[params.length - 1] === 'cash'
    if (isCash) {
      params.pop()
    }
    const queryString = getQueryString(params)
    const apiPath = isCash ? API_PATH.RETRIEVE_LEADERBOARD_USERS_V2 : API_PATH.RETRIEVE_LEADERBOARD_USERS
    const result = await ApiService.getInstance().get(`${apiPath}?${queryString}`, {
      // baseURL: 'https://nxtgenapi.pokerbaazi.com/msc',
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = (result) => {
    if (result?.status === 'fail') return result
    const { data = {} } = result?.response || {}
    const { users, current_user: currentUser, info, update_note: updateNote, updated_date: updateDate, start_date: startDate, is_podium: isPodium, prize_list: prizeList, how_it_works: howItWorks } = data
    let currentUserData = {}
    if (currentUser) {
      currentUserData = {
        rank: currentUser.rank,
        fullName: currentUser.full_name,
        img: getAvatarIcon(currentUser.img),
        mobile: currentUser.mobile,
        location: currentUser.location,
        regDate: currentUser.reg_date,
        gameName: currentUser.game_name,
        totalWinnings: currentUser.total_winnings,
        tournamentsWon: currentUser.tournaments_won,
        tournamentsCashed: currentUser.tournaments_cashed,
        tournamentsPlayed: currentUser.tournaments_played,
        npsSilver: currentUser.first_runner_up_count,
        npsBronze: currentUser.second_runner_up_count,
        username: currentUser.username,
        points: currentUser.points,
        prize: currentUser.prize,
      }
    }

    // const currentUserData = {}
    const isDummyList = Array.isArray(prizeList)
    const listData = isDummyList ? prizeList : users

    const topUsers = {}

    const userList = listData.map(item => {
      if (item.rank === 1 || item.rank === 2 || item.rank === 3) {
        topUsers['rank' + item.rank] = {
          rank: item.rank,
          fullName: item.full_name,
          img: getAvatarIcon(item.img),
          mobile: item.mobile,
          location: item.location,
          regDate: item.reg_date,
          gameName: item.game_name,
          totalWinnings: item.total_winnings,
          tournamentsWon: item.tournaments_won,
          tournamentsCashed: item.tournaments_cashed,
          tournamentsPlayed: item.tournaments_played,
          npsSilver: item.first_runner_up_count,
          npsBronze: item.second_runner_up_count,
          username: item.username,
          points: item.points,
          prize: item.prize,
        }
      }
      return {
        rank: item.rank,
        fullName: item.full_name,
        img: getAvatarIcon(item.img),
        mobile: item.mobile,
        location: item.location,
        regDate: item.reg_date,
        gameName: item.game_name,
        totalWinnings: item.total_winnings,
        tournamentsWon: item.tournaments_won,
        tournamentsCashed: item.tournaments_cashed,
        tournamentsPlayed: item.tournaments_played,
        npsSilver: item.first_runner_up_count,
        npsBronze: item.second_runner_up_count,
        username: item.username,
        points: item.points,
        prize: item.prize,
      }
    })
    return { userList, currentUserData, topUsers, info, updateNote, startDate, updateDate, isPodium, isDummyList, howItWorks }
  }

}
