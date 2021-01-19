import { flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'
import { LeaderBoardGameType } from './constant'

const LeaderBoardHeaderTypes = types
  .model('LeaderBoardHeaderTypes', {
    id: types.number,
    name: types.string,
  })

const LeaderBoardUserListTypes = types
  .model('LeaderBoardHeaderTypes', {
    rank: types.optional(types.string, "",),
    fullName: types.maybeNull(types.string),
    img: types.optional(types.string, ""),
    mobile: types.optional(types.string, ""),
    location: types.maybeNull(types.string),
    regDate: types.optional(types.string, ""),
    gameName: types.optional(types.string, ""),
    totalWinnings: types.maybeNull(types.number),
    tournamentsWon: types.maybeNull(types.number),
    tournamentsCashed: types.optional(types.number, 0),
    tournamentsPlayed: types.optional(types.number, 0),
    username: types.optional(types.string, ""),
    points: types.optional(types.number, 0),
    prize: types.optional(types.string, ""),
  })

const LeaderBoardTopsUserTypes = types.model('LeaderBoardTopsUserTypes', {
  rank1: LeaderBoardUserListTypes,
  rank2: LeaderBoardUserListTypes,
  rank3: LeaderBoardUserListTypes,
})

const LeaderBoardHeader = types
  .model('LeaderBoard', {
    selectedIndex: types.number,
    // leaderboardHeader: types.array(LeaderBoardHeaderTypes),
    leaderboarduserlist: types.array(LeaderBoardUserListTypes),
    currentUser: types.optional(LeaderBoardUserListTypes, {}),
    selectedLeaderboardListIndex: types.number,
    topUsers: LeaderBoardTopsUserTypes,
  })
  .views((self) => ({}))
  .volatile(() => ({
    isLoading: false,
    isLoadingUserList: false,
    isHeaderFetched: false,
    leaderboardHeader: [],
  }))
  .actions((self) => {

    const updateHeaderData = (data) => {
      self.leaderboardHeader = data
      self.isHeaderFetched = true
    }

    const updateHeaderOnClick = (currentIndex) => {
      self.selectedIndex = currentIndex
    }

    const updateLeaderBoardUsers = (data) => {
      self.leaderboarduserlist = data
    }

    const updateLeaderBoardTopUsers = (data) => {
      self.topUsers = data

    }

    const updateLeaderBoardCurrentUser = (data) => {
      self.currentUser = data
    }

    const setSelectedLeaderboardListIndex = (index) => {
      self.selectedLeaderboardListIndex = index
    }

    const fetchHeader = flow(function* (screenId: string, gameType: LeaderBoardGameType) {
      const params = [
        { key: 'game_type', value: gameType },
      ]
      try {
        self.isLoading = true
        const { msg } = yield Api.getLeaderBoard(params)
        self.isLoading = false
        const { response } = msg
        const { data } = response
        const { leaderboards } = data
        updateHeaderData(leaderboards)
      } catch (e) {
        self.isLoading = false
        console.error(e)
      }
    })

    const fetchLeaderBoardUserLists = flow(function* (screenId: string, gameType: string) {
      const id = self.leaderboardHeader[self.selectedIndex]?.id
      const params = [
        { key: 'game_type', value: gameType },
        { key: 'lb_id', value: id },
      ]
      try {
        self.isLoadingUserList = true
        const { msg } = yield Api.getLeaderBoardUsers(params)
        self.isLoadingUserList = false
        const { userList, currentUserData, topUsers } = msg
        updateLeaderBoardUsers(userList)
        updateLeaderBoardCurrentUser(currentUserData)
        updateLeaderBoardTopUsers(topUsers)
      } catch (e) {
        self.isLoadingUserList = false
        console.error(e)
      }
    })

    return { fetchHeader, fetchLeaderBoardUserLists, updateHeaderOnClick, setSelectedLeaderboardListIndex }

  })

export default LeaderBoardHeader
