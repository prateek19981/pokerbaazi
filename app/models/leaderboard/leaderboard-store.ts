import { applySnapshot, flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { DialogStateEnum, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'
import { LeaderBoardGameType } from './constant'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const LeaderBoardsType = types.model(
  'LeaderBoardsType', {
    id: types.optional(types.number, 0),
    name: types.optional(types.string, ''),
    startDate: types.optional(types.string, ''),
    endDate: types.optional(types.string, '')
  },
)
const LeaderboardIntervalTypes = types.model(
  'LeaderboardIntervalTypes', {
    startTime: types.string,
    endTime: types.string
  },
)

const LeaderBoardHeaderTypes = types
  .model('LeaderBoardHeaderTypes', {
    id: types.number,
    name: types.string,
    description: types.string,
    startDate: types.string,
    endDate: types.string,
    filterType: types.string,
    paidPlaces: types.number,
    prizePool: types.number,
    pointCriteria: types.string,
    leaderboards: types.array(LeaderBoardsType),
    intervals: types.array(LeaderboardIntervalTypes),
    isActive: types.boolean,
    startTime: types.string,
    endTime: types.string,
    isPodium: types.boolean,
  })

const LeaderBoardUserListTypes = types
  .model('LeaderBoardHeaderTypes', {
    rank: types.maybeNull(types.number),
    fullName: types.maybeNull(types.string),
    img: types.optional(types.number, 1),
    mobile: types.optional(types.string, ''),
    location: types.maybeNull(types.string),
    regDate: types.optional(types.string, ''),
    gameName: types.optional(types.string, ''),
    totalWinnings: types.maybeNull(types.number),
    tournamentsWon: types.maybeNull(types.number),
    tournamentsCashed: types.maybeNull(types.number),
    tournamentsPlayed: types.maybeNull(types.number),
    username: types.optional(types.string, ''),
    points: types.frozen(),
    prize: types.optional(types.string, ''),
    npsSilver: types.optional(types.number, 0),
    npsBronze: types.optional(types.number, 0)
  })

const LeaderBoardTopsUserTypes = types.model('LeaderBoardTopsUserTypes', {
  rank1: types.optional(LeaderBoardUserListTypes, {}),
  rank2: types.optional(LeaderBoardUserListTypes, {}),
  rank3: types.optional(LeaderBoardUserListTypes, {}),
})

const LeaderboardTypeDetails = types.model('LeaderboardTypeDetails', {
  name: types.optional(types.string, ''),
  startDate: types.optional(types.string, ''),
  endDate: types.optional(types.string, ''),
  filterType: types.optional(types.string, ''),
  pointCriteria: types.optional(types.string, ''),
  leaderboards: types.optional(types.array(LeaderBoardsType), []),
  intervals: types.optional(types.array(LeaderboardIntervalTypes), [])
})

const LeaderBoardHeader = types
  .model('LeaderBoard', {
    selectedIndex: types.number,
    leaderboarduserlist: types.array(LeaderBoardUserListTypes),
    currentUser: types.optional(LeaderBoardUserListTypes, {}),
    selectedLeaderboardListIndex: types.number,
    topUsers: types.optional(LeaderBoardTopsUserTypes, {}),
    info: types.optional(types.string, ''),
    startDate: types.optional(types.string, ''),
    updateNote: types.optional(types.string, ''),
    updateDate: types.optional(types.string, ''),
    isDummyList: types.optional(types.boolean, false),
    howItWorks: types.optional(types.string, '')
  }).extend(withRootStore)
  .views((self) => ({}))
  .volatile(() => ({
    isLoading: false,
    isLoadingUserList: false,
    isHeaderFetched: false,
    leaderboardHeader: [],
    cashData: [],
    tournamentData: [],
    leaderboardTypeDetails: {},
    lastFilter: {},
    isPodium: false,
    isErrorUserList: false
  }))
  .actions((self) => {

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note })
    }

    const updateLoaderStatus = (status) => {
      self.isLoading = status
    }

    const updateLoaderUserStatus = (status) => {
      self.isLoadingUserList = status
    }

    const updateHeaderOnClick = (currentIndex) => {
      self.selectedIndex = currentIndex

    }

    const updateLeaderBoardupdateNote = (data) => {
      self.updateNote = data
    }

    const updatePodiumLeaderBoard = (boolean) => {
      self.isPodium = boolean
    }

    const updateLeaderBoardupdateDate = (date) => {
      self.updateDate = date
    }

    const updateLeaderBoardinfo = (data) => {
      self.info = data
    }

    const updateLeaderBoardstartDate = (data) => {
      self.startDate = data
    }

    const updateLeaderBoardUsers = (data) => {
      self.leaderboarduserlist = !self.isDummyList ? data.filter(tournament =>
        tournament.rank !== 1 && tournament.rank !== 2 && tournament.rank !== 3,
      ) : data
    }

    const updateLeaderBoardTopUsers = (data) => {
      self.topUsers = data
    }

    const updateLeaderBoardCurrentUser = (data) => {
      self.currentUser = data
    }

    const updateLeaderBoardHowItWorks = (data) => {
      self.howItWorks = data
    }

    const setSelectedLeaderboardListIndex = (index) => {
      self.selectedLeaderboardListIndex = index
    }

    const updateleaderboardTypeDetails = (gameType) => {
      if (gameType === 'cash') {
        const cashGame = self.cashData.filter(game => game.id === self.selectedIndex)
        const {
          name,
          startDate,
          endDate,
          filterType,
          leaderboards,
          intervals,
          pointCriteria,
          isActive,
          isPodium,
          promotionLink
        } = cashGame[0]
        self.leaderboardTypeDetails = {
          name,
          startDate,
          endDate,
          filterType,
          leaderboards,
          intervals,
          pointCriteria,
          isActive,
          isPodium,
          promotionLink
        }
      } else {
        const tournamentGame = self.tournamentData.filter(game => game.id === self.selectedIndex)
        const {
          name,
          startDate,
          endDate,
          filterType,
          leaderboards,
          intervals,
          pointCriteria,
          isActive,
          isPodium,
          promotionLink,
          updatedLbDate
        } = tournamentGame[0]
        self.leaderboardTypeDetails = {
          name,
          startDate,
          endDate,
          filterType,
          leaderboards,
          intervals,
          pointCriteria,
          isActive,
          isPodium,
          promotionLink,
          updatedLbDate
        }
      }

    }

    const resetLeaderboardUser = () => {
      updateLeaderBoardupdateNote('')
      updateLeaderBoardupdateDate('')
      updateLeaderBoardinfo('')
      updateLeaderBoardHowItWorks('')
      updateLeaderBoardTopUsers({})
      updateLeaderBoardUsers([])
      self.isDummyList = false
    }

    const fetchHeader = flow(function* (screenId: string, gameType: LeaderBoardGameType) {
      const params = [
        { key: 'leaderboard_type', value: gameType },
      ]
      try {
        self.isLoading = true
        const { msg } = yield Api.getLeaderBoard(params)
        if (gameType === "cash") {
          self.cashData = msg.leaderboardList
        } else {
          self.tournamentData = msg.leaderboardList
        }
        const { leaderboardList } = msg
        self.isLoading = false
      } catch (e) {
        Sentry.log(`Fetch leaderboard List: ${{ id: screenId, status: SnackbarStatusEnum.ERROR }}`)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.leaderboardFailedToLoad' })
      }
    })

    const getFilterUserParams = (selectedHeader, filter) => {
      const { filterType, leaderboards, startDate, intervals, id } = selectedHeader
      const { index, date, time } = filter
      if (Object.keys(filter).length) {
        switch (filterType) {
          case 'custom':
            return [
              { key: 'leaderboard_id', value: leaderboards[index]?.id },
            ]
          case 'date_time':
            return [
              { key: 'group_id', value: id },
              { key: 'start_date', value: `${date} ${time}` },
            ]
          case 'date':
            return [
              { key: 'group_id', value: id },
              { key: 'start_date', value: `${date} 00:00:00` },
            ]
        }
      } else {
        return [
          { key: 'group_id', value: id },
        ]
      }

      return []
    }

    const fetchLeaderBoardUserLists = flow(function* (screenId: string, gameType: string, filter?: {}) {
      try {
        let params = []

        if (gameType === "cash") {
          const cashGame = self.cashData.filter(game => game.id === self.selectedIndex)
          params = getFilterUserParams(cashGame[0] || {}, filter)
        } else {
          const tournamentGame = self.tournamentData.filter(game => game.id === self.selectedIndex)
          params = getFilterUserParams(tournamentGame[0] || {}, filter)
        }

        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        self.isErrorUserList = false
        self.lastFilter = filter
        const { msg } = yield Api.getLeaderBoardUsers(params)
        const { userList, currentUserData, topUsers, info, updateNote, updateDate, startDate, isPodium, isDummyList, howItWorks } = msg
        self.isDummyList = isDummyList
        updateLeaderBoardupdateNote(updateNote)
        updateLeaderBoardupdateDate(updateDate)
        updateLeaderBoardinfo(info)
        updateLeaderBoardHowItWorks(howItWorks)
        updateLeaderBoardstartDate(startDate)
        updateLeaderBoardUsers(userList)
        updateLeaderBoardCurrentUser(currentUserData)
        updateLeaderBoardTopUsers(topUsers)
        updatePodiumLeaderBoard(isPodium)
        self.isLoadingUserList = false
      } catch (e) {
        self.isLoadingUserList = false
        self.isErrorUserList = true
        Sentry.log(`Fetch leaderBoard users list: ${{ id: screenId, status: SnackbarStatusEnum.ERROR }}`)
        updateLeaderBoardUsers([])
        // switch (e.code) {
        //   case 422080 :
        //     self.rootStore.ToasterStore.showSnackbar({
        //       id: screenId,
        //       status: SnackbarStatusEnum.ERROR,
        //       error: 'accountApi.noLeaderboardFound',
        //     })
        //     break
        //   case 422110 :
        //     self.rootStore.ToasterStore.showSnackbar({
        //       id: screenId,
        //       status: SnackbarStatusEnum.ERROR,
        //       error: 'accountApi.noLeaderboardFound',
        //     })
        //     break
        //   default :
        //     self.rootStore.ToasterStore.showSnackbar({
        //       id: screenId,
        //       status: SnackbarStatusEnum.ERROR,
        //       error: 'accountApi.noLeaderboardFound',
        //     })
        // }
      }
    })

    return {
      fetchHeader,
      fetchLeaderBoardUserLists,
      updateHeaderOnClick,
      setSelectedLeaderboardListIndex,
      updateLoaderStatus,
      updateLoaderUserStatus,
      showDialog,
      resetLeaderboardUser,
      updateleaderboardTypeDetails,
    }

  })

export default LeaderBoardHeader
