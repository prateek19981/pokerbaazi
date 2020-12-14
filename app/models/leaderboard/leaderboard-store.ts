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

const LeaderBoardHeader = types
  .model('LeaderBoard', {
    selectedIndex: types.number,
    leaderboardHeader: types.array(LeaderBoardHeaderTypes),
    leaderboarduserlist: types.array(LeaderBoardUserListTypes),
    currentUser: LeaderBoardUserListTypes,
    selectedLeaderboardListIndex: types.number,
  })
  .views((self) => ({}))
  .volatile(() => ({
    isLoading: false,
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
      console.log('leaderboardusers', self.leaderboarduserlist)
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
        const { msg } = yield Api.getLeaderBoard(params)
        const { response } = msg
        const { data } = response
        const { leaderboards } = data
        console.log('leaderboard', leaderboards)
        updateHeaderData(leaderboards)
      } catch (e) {
        console.log(e)
      }
    })

    const fetchLeaderBoardUserLists = flow(function* (screenId: string, gameType: string, id: string) {
      const params = [
        { key: 'game_type', value: gameType },
        { key: 'lb_id', value: id },
      ]
      try {
        self.isLoading = true
        const { msg } = yield Api.getLeaderBoardUsers(params)
        self.isLoading = false
        const { userList, currentUserData } = msg
        updateLeaderBoardUsers(userList)
        updateLeaderBoardCurrentUser(currentUserData)
      } catch (e) {
        console.log(e)
      }
    })

    return { fetchHeader, fetchLeaderBoardUserLists, updateHeaderOnClick, setSelectedLeaderboardListIndex }

  })

export default LeaderBoardHeader
