import { flow, types } from 'mobx-state-tree'

import { Sentry } from '@services'

import { SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { LeaderboardGameType } from './constant'
import { withRootStore } from '../../models/extensions/with-root-store'

const LeaderboardUserListTypes = types
  .model('LeaderboardHeaderTypes', {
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

const LeaderboardTopsUserTypes = types.model('LeaderboardTopsUserTypes', {
  rank1: types.optional(LeaderboardUserListTypes, {}),
  rank2: types.optional(LeaderboardUserListTypes, {}),
  rank3: types.optional(LeaderboardUserListTypes, {}),
})

const LeaderboardHeader = types
  .model('Leaderboard', {
    selectedIndex: types.number,
    leaderboardUserList: types.array(LeaderboardUserListTypes),
    currentUser: types.optional(LeaderboardUserListTypes, {}),
    selectedLeaderboardListIndex: types.number,
    topUsers: types.optional(LeaderboardTopsUserTypes, {}),
    info: types.optional(types.string, ''),
    startDate: types.optional(types.string, ''),
    updateNote: types.optional(types.string, ''),
    updateDate: types.optional(types.string, ''),
    isDummyList: types.optional(types.boolean, false),
    howItWorks: types.optional(types.string, '')
  }).extend(withRootStore)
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

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string) => {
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
    const updateLeaderboardUpdateNote = (data) => {
      self.updateNote = data
    }

    const updatePodiumLeaderboard = (boolean) => {
      self.isPodium = boolean
    }

    const updateLeaderboardUpdateDate = (date) => {
      self.updateDate = date
    }

    const updateLeaderboardInfo = (data) => {
      self.info = data
    }

    const updateLeaderboardStartDate = (data) => {
      self.startDate = data
    }

    const updateLeaderboardUsers = (data) => {
      self.leaderboardUserList = !self.isDummyList ? data.filter(tournament =>
        tournament.rank !== 1 && tournament.rank !== 2 && tournament.rank !== 3,
      ) : data
    }

    const updateLeaderboardTopUsers = (data) => {
      self.topUsers = data
    }

    const updateLeaderboardCurrentUser = (data) => {
      self.currentUser = data
    }

    const updateLeaderboardHowItWorks = (data) => {
      self.howItWorks = data
    }

    const setSelectedLeaderboardListIndex = (index) => {
      self.selectedLeaderboardListIndex = index
    }

    const updateLeaderboardTypeDetails = (gameType) => {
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
      updateLeaderboardUpdateNote('')
      updateLeaderboardUpdateDate('')
      updateLeaderboardInfo('')
      updateLeaderboardHowItWorks('')
      updateLeaderboardTopUsers({})
      updateLeaderboardUsers([])
      self.isDummyList = false
    }

    const fetchHeader = flow(function* (screenId: string, gameType: LeaderboardGameType) {
      const params = [
        { key: 'leaderboard_type', value: gameType },
      ]
      try {
        self.isLoading = true
        const { msg } = yield Api.getLeaderboard(params)
        if (gameType === "cash") {
          self.cashData = msg.leaderboardList
        } else {
          self.tournamentData = msg.leaderboardList
        }
        self.isLoading = false
      } catch (e) {
        Sentry.log(`Fetch leaderboard List: ${{ id: screenId, status: SnackbarStatusEnum.ERROR }}`)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.leaderboardFailedToLoad' })
      }
    })

    const getFilterUserParams = (selectedHeader, filter) => {
      const { filterType, leaderboards, id } = selectedHeader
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

    const fetchLeaderboardUserLists = flow(function* (screenId: string, gameType: string, filter?: {}) {
      try {
        let params: any[]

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
        const { msg } = yield Api.getLeaderboardUsers(params)
        const { userList, currentUserData, topUsers, info, updateNote, updateDate, startDate, isPodium, isDummyList, howItWorks } = msg
        self.isDummyList = isDummyList
        updateLeaderboardUpdateNote(updateNote)
        updateLeaderboardUpdateDate(updateDate)
        updateLeaderboardInfo(info)
        updateLeaderboardHowItWorks(howItWorks)
        updateLeaderboardStartDate(startDate)
        updateLeaderboardUsers(userList)
        updateLeaderboardCurrentUser(currentUserData)
        updateLeaderboardTopUsers(topUsers)
        updatePodiumLeaderboard(isPodium)
        self.isLoadingUserList = false
      } catch (e) {
        self.isLoadingUserList = false
        self.isErrorUserList = true
        Sentry.log(`Fetch leaderBoard users list: ${{ id: screenId, status: SnackbarStatusEnum.ERROR }}`)
        updateLeaderboardUsers([])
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
      fetchLeaderboardUserLists,
      updateHeaderOnClick,
      setSelectedLeaderboardListIndex,
      updateLoaderStatus,
      updateLoaderUserStatus,
      showDialog,
      resetLeaderboardUser,
      updateLeaderboardTypeDetails,
    }

  })

export default LeaderboardHeader
