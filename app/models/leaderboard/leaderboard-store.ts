import { flow, types } from 'mobx-state-tree'

import { Sentry } from '@services'
import { LeaderboardGameType, SNACKBAR_STATUS } from '@constants'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

import { LeaderboardListFilterModel } from './leaderboard-list-filter'
import { FinishedLeaderboardListFilterModel } from './finished-leaderboard-list-filter'

// Leaderboard cache interval of 10 mins
const CACHE_AGE = 10 * 60 * 1000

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
    leaderboardCache: {}
  }))
  .views(self => ({

    get filteredCashLeaderBoard() {
      return self.filterDetails.filter(self.cashListData)
    },

    get filteredFinishedLeaderBoard() {
      return self.finishedLeaderboardFilterDetails.filter(self.finishedLeaderboard)
    }

  }))
  .actions((self) => ({

    setHeaderOnClick: (selectedIndex) => { self.selectedIndex = selectedIndex },

    setSelectedLeaderboardListIndex: (index) => { self.selectedLeaderboardListIndex = index },

    updateCashListData: (cashListData) => { self.cashListData = cashListData },

    updateCashPromotion: (selectedCashPromotion) => { self.selectedCashPromotion = selectedCashPromotion },

    clearLeaderboardCache: () => { self.leaderboardCache = {} },

    updateLeaderboardUsers: (data) => {
      self.leaderboardUserList = !self.isDummyList ? data.filter(tournament =>
        tournament.rank !== 1 && tournament.rank !== 2 && tournament.rank !== 3,
      ) : data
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

      const game = gameListData?.find(game => game.id === self.selectedIndex)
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
        const cachedData = self.leaderboardCache[`${gameType}-${gameId}-${gameBigBlind}`]
        if (cachedData) {
          if (Date.now() - cachedData.cachedTime < CACHE_AGE) {
            return { msg: cachedData.msg }
          }
        }
        const { msg } = yield Api.getLeaderboard(params)
        self.leaderboardCache[`${gameType}-${gameId}-${gameBigBlind}`] = { msg, cachedTime: Date.now() }

        if (gameType === "cash") {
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
      const params = [
        { key: 'game_type', value: promotionType },
      ]
      try {
        const { msg } = yield Api.getFinishedLeaderBoard(params)
        self.finishedLeaderboard = msg?.lbList || []
        return self.finishedLeaderboard
      } catch (e) {
        return null
      }
    }),

    fetchLeaderboardForTable: flow(function* (gameType:number, bigBlind:number) {
      try {
        const { msg } = yield Api.getLeaderboardForTable([
          { key: 'mini_game_type', value: gameType },
          { key: 'big_blind', value: bigBlind },
        ])
        return msg
      } catch (e) {
      }
    }),

    getFilterUserParams: (selectedHeader, filter) => {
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
    },
    getUserLeaderboardEarningsDetails: flow(function* () {
      try {
        const userEarningDetails = yield Api.getLeaderBoardEarningDetails()
        self.userEarningDetails = userEarningDetails?.data
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
      }
    }),

    getLeaderboardWinningLedger: flow(function* (offset:number) {
      try {
        if (offset) {
          self.ledgerItemsOffset += offset
        } else {
          self.ledgerItemsOffset = 0
        }
        const leaderboardWinningLedger = yield Api.getLeaderboardWinningLedger({ offset: self.ledgerItemsOffset, limit: 20 })
        const { list = [], totalRecords = 0 } : any = leaderboardWinningLedger?.data || { }
        if (offset) {
          self.winningLedger = { list: [...self.winningLedger.list, ...list], totalRecords }
        } else {
          self.winningLedger = { list, totalRecords }
        }
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
      }
    }),
  }))
  .actions(self => ({
    fetchLeaderboardUserLists: flow(function* (screenId: string, gameType: string, filter?:ObjectType, overrideParams?: any) {
      try {
        let params: any[]

        if (gameType === "cash") {
          const cashGame = self.cashListData.filter(game => game.id === self.selectedIndex)
          params = self.getFilterUserParams(cashGame[0] || {}, filter)
        } else {
          const tournamentGame = self.tournamentData.filter(game => game.id === self.selectedIndex)
          params = self.getFilterUserParams(tournamentGame[0] || {}, filter)
        }

        if (overrideParams) {
          params = overrideParams
        }

        self.isErrorUserList = false
        self.lastFilter = filter
        if (self.selectedCashPromotion?.promotionType === 'lic' || self.selectedCashPromotion?.promotionType === 'cash' || self.selectedCashPromotion?.promotionType === 'cash_royale') {
          params.push('cash')
        }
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

      } catch (e) {
        self.isLoadingUserList = false
        self.isErrorUserList = true
        Sentry.log(`Fetch leaderBoard users list: ${JSON.stringify({ id: screenId, status: SNACKBAR_STATUS.ERROR })}`)
        self.updateLeaderboardUsers([])
      }
    }),

    fetchTableLeaderBoardData: flow (function*(table, gameBigBlind) {
      let data = yield self.fetchLeaderboardForTable(table?.gameId, gameBigBlind)

      if (data?.groupId) {
        const { groupId } = data
        yield self.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard, table?.gameId, gameBigBlind)

        const cashPromotion = self.cashData.find(promotion => promotion.leaderboardGroup.find(group => group.id === groupId))
        self.updateCashPromotion(cashPromotion)
        self.setHeaderOnClick(groupId)
        self.updateCashListData(cashPromotion.leaderboardGroup)
        self.updateLeaderboardTypeDetails('cash')
        const leaderboard = cashPromotion?.leaderboardGroup?.find(group => group.id === groupId) || {}
        const { paidPlaces, userData } = leaderboard || {}
        const promotionName = self.selectedCashPromotion?.promotionName

        data = {
          ...data,
          paidPlaces: paidPlaces || 0,
          userRank: userData?.rank || 0,
          promotionName: promotionName || '',
        }
      }
      return data
    }),

  }))

export type LeaderboardStoreType = typeof LeaderboardModel.Type;
