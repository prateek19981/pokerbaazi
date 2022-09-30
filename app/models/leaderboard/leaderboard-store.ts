import { flow, types } from 'mobx-state-tree'

import { Sentry } from '@services'
import { LeaderboardGameType, SNACKBAR_STATUS } from '@constants'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

import { LeaderboardListFilterModel } from './leaderboard-list-filter'
import { FinishedLeaderboardListFilterModel } from './finished-leaderboard-list-filter'
import { checkDateInBetween, checkIsAfter, DATE_FORMAT, formatDate, getDateInUTC, subtractFromDate, TIME_HANDS } from '@utils'
import { get } from 'lodash'

export const LeaderboardModel = types
  .model('Leaderboard', {
    filterDetails: types.optional(LeaderboardListFilterModel, {}),
    finishedLeaderboardFilterDetails: types.optional(FinishedLeaderboardListFilterModel, {}),
  })
  .extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
    isLoadingUserList: false,
    cashData: [],
    totalPromotionWinnings: 0,
    cashListData: [],
    selectedCashPromotion: null,
    tournamentData: [],
    leaderboardTypeDetails: {},
    lastFilter: {},
    isPodium: false,
    isErrorUserList: false,
    finishedLeaderboard: [],
    selectedIndex: 0,
    leaderboardUserList: [],
    currentUser: {},
    selectedLeaderboardListIndex: 0,
    topUsers: {},
    info: '',
    startDate: '',
    updateNote: '',
    updateDate: '',
    isDummyList: false,
    howItWorks: '',
    userEarningDetails: {},
    winningLedger: { totalRecords: 0, list: [] },
    ledgerItemsOffset: 0,
    leaderboardCache: {},
  }))
  .views((self) => ({
    get filteredCashLeaderBoard() {
      return self.filterDetails.filter(self.cashListData)
    },

    get filteredFinishedLeaderBoard() {
      return self.finishedLeaderboardFilterDetails.filter(self.finishedLeaderboard)
    },
  }))
  .actions((self) => ({
    setHeaderOnClick: (selectedIndex) => {
      self.selectedIndex = selectedIndex
    },

    setSelectedLeaderboardListIndex: (index) => {
      self.selectedLeaderboardListIndex = index
    },

    updateCashListData: (cashListData) => {
      self.cashListData = cashListData
    },

    updateCashPromotion: (selectedCashPromotion) => {
      self.selectedCashPromotion = selectedCashPromotion
    },

    clearLeaderboardCache: () => {
      self.leaderboardCache = {}
    },

    updateLeaderboardUsers: (data) => {
      self.leaderboardUserList = !self.isDummyList
        ? data.filter((tournament) => tournament.rank !== 1 && tournament.rank !== 2 && tournament.rank !== 3)
        : data
    },

    resetLeaderboardUser: () => {
      self.updateNote = ''
      self.updateDate = ''
      self.info = ''
      self.howItWorks = ''
      self.topUsers = {}
      self.leaderboardUserList = []
      self.isDummyList = false
    },

    updateLeaderboardTypeDetails: (gameType) => {
      const gameListData = gameType === 'cash' ? self.cashListData : self.tournamentData

      const game = gameListData?.find((game) => game.id === self.selectedIndex)
      if (game) {
        self.leaderboardTypeDetails = {
          name: game.name,
          startDate: game.startDate,
          endDate: game.endDate,
          filterType: game.filterType,
          leaderboards: game.leaderboards,
          intervals: game.intervals,
          pointCriteria: game.pointCriteria,
          isActive: game.isActive,
          isPodium: game.isPodium,
          promotionLink: game.promotionLink,
          updatedLbDate: game.updatedLbDate,
        }
      }
    },

    fetchLeaderboardData: flow(function* (gameType: LeaderboardGameType, gameId: number, gameBigBlind: number) {
      const params = { leaderboard_type: gameType }
      try {
        self.isLoading = true
        const { msg } = yield Api.getLeaderboard(params)
        if (gameType === 'cash') {
          self.cashData = msg.leaderboardList
          self.totalPromotionWinnings = msg.totalPromotionWinnings
        } else {
          self.tournamentData = msg.leaderboardList
        }
        self.isLoading = false
        return msg
      } catch (error) {
        self.isLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getLeaderboardFailed', sentryLogText: 'getLeaderboard' })
      }
    }),

    fetchFinishedLeaderboard: flow(function* (promotionType: string) {
      const params = [{ key: 'game_type', value: promotionType }]
      try {
        const { msg } = yield Api.getFinishedLeaderBoard(params)
        self.finishedLeaderboard = msg?.lbList || []
        return self.finishedLeaderboard
      } catch (e) {
        return null
      }
    }),

    fetchLeaderboardForTable: flow(function* (gameType: number, bigBlind: number) {
      try {
        const { msg } = yield Api.getLeaderboardForTable([
          { key: 'mini_game_type', value: gameType },
          { key: 'big_blind', value: bigBlind },
        ])
        return msg
      } catch (e) {}
    }),

    getFilterUserParams: (selectedHeader, filter) => {
      const { filterType, leaderboards, id } = selectedHeader
      const { index, date, time } = filter
      if (Object.keys(filter).length) {
        switch (filterType) {
          case 'custom':
            return [{ key: 'leaderboard_id', value: leaderboards[index]?.id }]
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
        return [{ key: 'group_id', value: id }]
      }

      return []
    },
    getUserLeaderboardEarningsDetails: flow(function* () {
      try {
        const userEarningDetails = yield Api.getLeaderBoardEarningDetails()
        self.userEarningDetails = userEarningDetails?.data
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
      }
    }),

    getLeaderboardWinningLedger: flow(function* (offset: number) {
      try {
        if (offset) {
          self.ledgerItemsOffset += offset
        } else {
          self.ledgerItemsOffset = 0
        }
        const leaderboardWinningLedger = yield Api.getLeaderboardWinningLedger({ offset: self.ledgerItemsOffset, limit: 20 })
        const { list = [], totalRecords = 0 }: any = leaderboardWinningLedger?.data || {}
        if (offset) {
          self.winningLedger = { list: [...self.winningLedger.list, ...list], totalRecords }
        } else {
          self.winningLedger = { list, totalRecords }
        }
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
      }
    }),
    initialFilter: flow(function* (gameType: string, isAfterStartTime, isIntervalActive) {
      const { leaderboardTypeDetails } = self.rootStore.LeaderboardStore
      const isLeaderboardActive = leaderboardTypeDetails.isActive || isIntervalActive

      const { endDate, filterType, intervals, updatedLbDate } = leaderboardTypeDetails
      const today =
        gameType === 'tournament' && updatedLbDate
          ? formatDate(updatedLbDate, DATE_FORMAT.YYYY_MM_DD)
          : formatDate(Date.now(), DATE_FORMAT.YYYY_MM_DD)
      let date = checkIsAfter(today, endDate) ? endDate : today
      const currentTime = formatDate(null, DATE_FORMAT.HH)

      // Sending group_id(handled in store) when tournament leaderboard has not started
      if (!isAfterStartTime && gameType === 'tournament') {
        return {}
      }

      let time = get(intervals, '[0].startTime', '')
      switch (filterType) {
        case 'custom': {
          let index = 0
          if (leaderboardTypeDetails.leaderboards) {
            leaderboardTypeDetails.leaderboards.forEach((item, i) => {
              if (item.startDate && item.endDate) {
                const startTime = item.startTime ?? '12:00:00'
                const endTime = item.endTime ?? '23:59:59'
                const currentDate = getDateInUTC(new Date(), true)
                const startDate = getDateInUTC(new Date(`${item.startDate} ${startTime}`))
                const endDate = getDateInUTC(new Date(`${item.endDate} ${endTime}`))
                if (checkDateInBetween(startDate, endDate, currentDate)) {
                  index = i
                }
              }
            })
          }
          return { index }
        }
        case 'date_time':
          intervals.forEach(({ startTime, endTime }) => {
            const hour = startTime?.slice(0, 2) || ''
            const endHour = endTime?.slice(0, 2) || ''
            if (+currentTime >= +hour) {
              time = startTime
            } else if (+hour > +endHour && isLeaderboardActive) {
              // In case of midnight leaderboard with 10pm to 4am
              // sending date according to 10pm
              date = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
            }
          })
          return { date, time }
        case 'date': {
          return {
            date,
            time: '00:00:00',
          }
        }
        default:
          return {}
      }
    }),
  }))
  .actions((self) => ({
    fetchLeaderboardUserLists: flow(function* (screenId: string, gameType: string, filter?: ObjectType, overrideParams?: any) {
      try {
        let params: any[]

        if (gameType === 'cash') {
          const cashGame = self.cashListData.find((game) => game.id === self.selectedIndex)
          params = self.getFilterUserParams(cashGame || {}, filter)
        } else {
          const tournamentGame = self.tournamentData.find((game) => game.id === self.selectedIndex)
          params = self.getFilterUserParams(tournamentGame || {}, filter)
        }

        if (overrideParams) {
          params = overrideParams
        }

        // we also need to add 'cash' into params when there are overrideParams in case of cash game
        if (gameType === 'cash') {
          params.push('cash')
        }
        self.isErrorUserList = false
        self.lastFilter = filter
        const { msg } = yield Api.getLeaderboardUsers(params)
        const { userList, currentUserData, topUsers, info, updateNote, updateDate, startDate, isPodium, isDummyList, howItWorks } = msg
        self.isLoadingUserList = false
        self.isDummyList = isDummyList
        self.updateNote = updateNote
        self.isPodium = isPodium
        self.updateDate = updateDate
        self.info = info
        self.howItWorks = howItWorks
        self.startDate = startDate
        self.currentUser = currentUserData
        self.topUsers = topUsers
        self.updateLeaderboardUsers(userList)
        return currentUserData
      } catch (e) {
        self.isLoadingUserList = false
        self.isErrorUserList = true
        Sentry.log(`Fetch leaderBoard users list: ${JSON.stringify({ id: screenId, status: SNACKBAR_STATUS.ERROR })}`)
        self.updateLeaderboardUsers([])
      }
    }),

    fetchTableLeaderBoardData: flow(function* (table, gameBigBlind) {
      let data = yield self.fetchLeaderboardForTable(table?.gameId, gameBigBlind)
      if (data?.groupId) {
        const { groupId } = data
        const gameType = LeaderboardGameType.CashLeaderboard

        yield self.fetchLeaderboardData(gameType, table?.gameId, gameBigBlind)

        const cashPromotion = self.cashData.find((promotion) => promotion.leaderboardGroup.find((group) => group.id === groupId))
        if (!cashPromotion) {
          return
        }
        self.updateCashPromotion(cashPromotion)
        self.setHeaderOnClick(groupId)
        self.updateCashListData(cashPromotion.leaderboardGroup)
        self.updateLeaderboardTypeDetails('cash')

        const leaderboard = cashPromotion?.leaderboardGroup?.find((group) => group.id === groupId) || {}
        const { paidPlaces } = leaderboard || {}

        const promotionName = self.selectedCashPromotion?.promotionName

        data = {
          ...data,
          paidPlaces: paidPlaces || 0,
          promotionName: promotionName || '',
        }
      }
      return data
    }),
  }))

export type LeaderboardStoreType = typeof LeaderboardModel.Type
