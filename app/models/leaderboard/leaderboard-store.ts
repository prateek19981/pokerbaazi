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
    rank: types.number,
    fullName: types.string,
    img: types.string,
    mobile: types.string,
    location: types.string,
    regDate: types.string,
    gameName: types.string,
    totalWinnings: types.number,
    tournamentsWon: types.number,
    tournamentsCashed: types.number,
    tournamentsPlayed: types.number,
    username: types.string,
    points: types.number,
    prize: types.string,
  })

const LeaderBoardTopsUserTypes = types.model('LeaderBoardTopsUserTypes', {
  rank1: LeaderBoardUserListTypes,
  rank2: LeaderBoardUserListTypes,
  rank3: LeaderBoardUserListTypes,
})

const LeaderBoardHeader = types
  .model('LeaderBoard', {
    selectedIndex: types.number,
    leaderboardHeader: types.array(LeaderBoardHeaderTypes),
    leaderboarduserlist: types.array(LeaderBoardUserListTypes),
    currentUser: LeaderBoardUserListTypes,
    selectedLeaderboardListIndex: types.number,
    topUsers: LeaderBoardTopsUserTypes,
  })
  .views((self) => ({}))
  .volatile(() => ({
    isLoading: false,
    isLoadingUserList: false,
  }))
  .actions((self) => {

    const updateHeaderData = (data) => {
      self.leaderboardHeader = data
    }

    const updateHeaderOnClick = (currentIndex) => {
      self.selectedIndex = currentIndex
    }

    const updateLeaderBoardUsers = (data) => {
      self.leaderboarduserlist = data
      // console.log('leaderboardusers', self.leaderboarduserlist)
    }

    const updateLeaderBoardTopUsers = (data) => {
      self.topUsers = data

      // console.log('top user store', self.topUsers)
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
        console.error(e)
      }
    })

    const fetchLeaderBoardUserLists = flow(function* (screenId: string, gameType: string, id: string) {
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
        console.error(e)
      }
    })

    return { fetchHeader, fetchLeaderBoardUserLists, updateHeaderOnClick, setSelectedLeaderboardListIndex }

  })

export default LeaderBoardHeader
