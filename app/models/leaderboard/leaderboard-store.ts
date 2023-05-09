import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { LeaderboardGameType, SNACKBAR_STATUS } from '@constants'
import { checkDateInBetween, checkIsAfter, DATE_FORMAT, formatDate, getDateInUTC, getMillis, subtractFromDate, TIME_HANDS } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'
import { LeaderboardListFilterModel } from './leaderboard-list-filter'
import { FinishedLeaderboardListFilterModel } from './finished-leaderboard-list-filter'

// const LEADERBOARD_REFRESH_IN_MINUTES = 10
//
// const LEADERBOARD_UPDATE_DELAY = 10 * 1000
// const LEADERBOARD_CACHE_AGE = LEADERBOARD_REFRESH_IN_MINUTES * 60 * 1000 + LEADERBOARD_UPDATE_DELAY

const LEADERBOARD_REFRESH_IN_MINUTES = 0
const LEADERBOARD_CACHE_AGE = 0
const leaderboardActions = (self) => ({
  updateLeaderboardUsers: (data) => {
    self.leaderboardUserList = data
  },
  updateMyLeaderboardUsers: (data) => {
    self.leaderboardUserList = data
  },
  updateTableLeaderboardData: (key) => {
    const tableData = { ...self.tableLeaderboardData }
    delete tableData[key]
    self.tableLeaderboardData = tableData
  },
  updatePusherTableLeaderboardData: (eventData) => {
    self.tableLeaderboardStatsEventCache = eventData
    const tableData = { ...self.tableLeaderboardData }
    delete tableData[key]
    self.tableLeaderboardData = tableData
  },
  updatePusherTableLeaderboardData: (eventData) => {
    self.tableLeaderboardStatsEventCache = eventData
  },


  resetLeaderboardUser: () => {
    self.updateNote = ''
    self.updateDate = ''
    self.info = ''
    self.howItWorks = ''
    self.pointCriteria = 'coins'
    self.topUsers = {}
    self.leaderboardUserList = []
    self.isDummyList = false
  },

  getLeaderboardTypeDetails: (gameType, selectedPromotionIndex, groupId, isFinished) => {
    const gameListData =
      (isFinished && gameType === 'cash')
        ? self.finishedLeaderboards
        : gameType === 'cash'
          ? self.cashLeaderboardData[selectedPromotionIndex]?.leaderboardGroup
          : self.tournamentLeaderboardData
    const game = gameListData?.find((game) => game.id === groupId)
    if (game) {
      return {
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
        startTime: game.startTime,
        endTime: game.endTime,
        prizePool: game.prizePool,
        paidPlaces: game.paidPlaces,
        promotionIcon: self.cashLeaderboardData[selectedPromotionIndex]?.promotionIcon
      }
    }
    return null
  },
  getMyLeaderboardTypeDetails: (data) => {
    if (data) {
      return {
        name: data?.name,
        startDate: data.startDate,
        endDate: data.endDate,
        startTime: data.startTime,
        endTime: data.endTime,
        filterType: 'date_time',
        leaderboards: data?.leaderboards,
        intervals: data.intervals,
        pointCriteria: self?.pointCriteria,
        isActive: data?.isActive,
        isPodium: data?.isPodium,
        promotionLink: data?.promotionLink,
        updatedLbDate: data?.updatedLbDate,
      }
    }
    return null
  },
  fetchLeaderboardData: flow(function* (gameType: LeaderboardGameType, hideError: boolean) {
    const params = { leaderboard_type: gameType }
    try {
      self.isLoading = true
      if (gameType === 'cash') {
        if (self.leaderboardLastUpdated.cash + LEADERBOARD_CACHE_AGE < Date.now()) {
          const { msg } = yield Api.getLeaderboard(params)
          self.cashLeaderboardData = msg.leaderboardList
          self.totalCashPromotionWinnings = msg.totalCashPromotionWinnings
          self.leaderboardLastUpdated.cash = 0
          msg.leaderboardList.forEach((promotion) => {
            promotion.leaderboardGroup.forEach((leaderboard) => {
              const lastUpdated = leaderboard.updatedLbDate ? getMillis(leaderboard.updatedLbDate) : 0
              if (lastUpdated > self.leaderboardLastUpdated.cash) {
                self.leaderboardLastUpdated.cash = lastUpdated
              }
            })
          })
          if (!self.leaderboardLastUpdated.cash) {
            const date = new Date()
            date.setMilliseconds(0)
            date.setSeconds(10)
            date.setMinutes(Math.floor(date.getMinutes() / LEADERBOARD_REFRESH_IN_MINUTES) * LEADERBOARD_REFRESH_IN_MINUTES)
            self.leaderboardLastUpdated.cash = Date.now()
          }
        }
      } else {
        if (self.leaderboardLastUpdated.tournament + LEADERBOARD_CACHE_AGE < Date.now()) {
          const { msg } = yield Api.getLeaderboard(params)
          self.tournamentLeaderboardData = msg.leaderboardList
          self.leaderboardLastUpdated.tournament = Date.now()
        }
      }
      self.isLoading = false
      return { success: true, promotionList: self.cashLeaderboardData }
      return { success: true, promotionList: self.cashLeaderboardData }
    } catch (error) {
      self.isLoading = false
      if (!hideError) {
        self.rootStore.onApiError({ error, defaultError: 'getLeaderboardFailed', sentryLogText: 'getLeaderboard' })
      }
      return { success: false }
    }
  }),

  fetchFinishedLeaderboard: flow(function* (promotionType: string) {
    const params = { game_type: promotionType }
    try {
      const { msg } = yield Api.getFinishedLeaderBoard(params)
      self.finishedLeaderboards = msg?.lbList || []
      return self.finishedLeaderboards
    } catch (e) {
      return null
    }
  }),

  fetchMyRecentLeaderboards: flow(function* (filterType: string) {
    const params = { filter_type: filterType }
    try {
      const { msg } = yield Api.getMyLeaderboards(params)
      self.myRecentLeaderboards = msg?.lbList || []
      // return self.myRecentLeaderboards
    } catch (e) {
      return null
    }
  }),

  fetchMyLeaderboards: flow(function* () {
    const params = { filter_type: 'recently,currently,mostly' }
    try {
      const { msg } = yield Api.getMyLeaderboards(params)
      self.myLeaderboardData = msg || {}
      self.myLeaderboardData.mostLeaderboard.forEach(item => {
        item.userData.rank = 0
        item.userData.coins = 'N/A'
        item.userData.winnings = 'N/A'
      })
      self.myLeaderboardData.recentLeaderboard.forEach(item => {
        item.isActive = false
      })
    } catch (e) {
      return null
    }
  }),

  getFilterUserParams: (selectedHeader, filter) => {
    const { filterType, leaderboards, id } = selectedHeader
    const { index, date, time } = filter
    if (Object.keys(filter).length) {
      switch (filterType) {
        case 'custom':
          return { leaderboard_id: leaderboards[index]?.id }
        case 'date_time':
          return { group_id: id, start_date: `${date} ${time}` }
        case 'date':
          return { group_id: id, start_date: `${date} 00:00:00` }
      }
    } else {
      return { group_id: id }
    }

    return []
  },
  getLeaderboardTimePicker: (stake, gameType) => {
    const slots = {}
    const timerItems = []
    self.filteredLeaderboards.forEach(element => {
      if (element.stakesGroup === stake && element.gameType === gameType) {
        const key = element.startTime + '-' + element.endTime
        if (!slots[key]) {
          slots[key] = true
          const label = `${formatDate(element.startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)} to ${formatDate(
            element.endTime,
            DATE_FORMAT.h_mm_A,
            DATE_FORMAT.HH_mm_ss,
          )}`
          timerItems.push({ value: element.startTime, label })
        }
      }
    })
    return timerItems
  },
  getUserLeaderboardEarningsDetails: flow(function* () {
    try {
      const userEarningDetails = yield Api.getLeaderBoardEarningDetails()
      self.userEarningDetails = userEarningDetails?.data
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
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
      self.rootStore.onApiError({ error, defaultError: 'getLeaderboardWinnings', sentryLogText: 'getLeaderboardWinnings' })
    }
  }),
  initialFilter: (
    gameType: string,
    promotionType: string,
    groupId: number,
    isAfterStartTime = false,
    isIntervalActive = false,
    isFinished = false,
  ) => {
    const leaderboardTypeDetails: any = self.getLeaderboardTypeDetails(gameType, promotionType, groupId, isFinished)
    const isLeaderboardActive = leaderboardTypeDetails?.isActive || isIntervalActive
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
      case 'date_time': {
        let time = intervals?.[0]?.startTime || ''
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
      }
      case 'date': {
        return { date, time: '00:00:00' }
      }
      default:
        return {}
    }
  },
  myLeaderboardInitialFilter: (data) => {
    const isLeaderboardActive = data?.isActive
    const { endDate, intervals } = data

    const today = formatDate(Date.now(), DATE_FORMAT.YYYY_MM_DD)
    let date = checkIsAfter(today, endDate) ? endDate : today
    const currentTime = formatDate(null, DATE_FORMAT.HH)
    let time = intervals?.[0]?.startTime || ''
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
  },
  fetchLeaderboardUserLists: flow(function* (gameType: string, selectedPromotionIndex:number, groupId:string, filter?: any, overrideParams?: any) {
    try {
      let params: any

      if (gameType === 'cash') {
        const cashListData = self.cashLeaderboardData[selectedPromotionIndex]?.leaderboardGroup
        const cashGame = cashListData.find((game) => String(game.id) === String(groupId))
        params = self.getFilterUserParams(cashGame || {}, filter)
      } else {
        const tournamentGame = self.tournamentLeaderboardData[selectedPromotionIndex]
        params = self.getFilterUserParams(tournamentGame || {}, filter)
      }

      if (overrideParams) {
        // params = { ...params, ...overrideParams }
      }

      params.gameType = gameType

      self.isErrorUserList = false
      self.lastFilter = filter
      const { msg } = yield Api.getLeaderboardUsers(params)
      const { userList, currentUserData, topUsers, info, updateNote, updateDate, startDate, isPodium, isDummyList, howItWorks, pointCriteria } = msg
      self.isLoadingUserList = false
      self.isDummyList = isDummyList
      self.updateNote = updateNote
      self.isPodium = isPodium
      self.updateDate = updateDate
      self.info = info
      self.howItWorks = howItWorks
      self.pointCriteria = pointCriteria
      self.startDate = startDate
      self.currentUser = currentUserData
      self.topUsers = topUsers
      self.updateLeaderboardUsers(userList)
      return currentUserData
    } catch (e) {
      self.isLoadingUserList = false
      self.isErrorUserList = true
      Sentry.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      self.updateLeaderboardUsers([])
    }
  }),
  fetchMyLeaderboardUserLists: flow(function* (filter, groupId) {
    try {
      // params.gameType = 'cash'
      const { date, time } = filter
      const params = { group_id: groupId, start_date: `${date} ${time}`, gameType: 'cash' }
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
      self.updateMyLeaderboardUsers(userList)
      return currentUserData
    } catch (e) {
      self.isLoadingUserList = false
      self.isErrorUserList = true
      Sentry.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      self.updateMyLeaderboardUsers([])
    }
  }),

  transformStatsEventResponse: (event) => {
    const {
      leaderboard_group_id: groupId,
      leaderboard_id: leaderboardId,
      rank: userRank,
      paid_places: paidPlaces,
      created_at: createdAt,
      end_date: endDate,
      start_date: startDate,
      promotion_name: promotionName,
      user_id: userId,
      points, timestamp,
    } = event
    return { groupId, leaderboardId, userRank, paidPlaces, createdAt, endDate, startDate, promotionName, success: true, points, timestamp, userId }
  },

  fetchTableLeaderBoardData: async (gameId, gameBigBlind, tournamentTypeId, tableId) => {

  transformStatsEventResponse: (event) => {
    const {
      leaderboard_group_id: groupId,
      leaderboard_id: leaderboardId,
      rank: userRank,
      paid_places: paidPlaces,
      created_at: createdAt,
      end_date: endDate,
      start_date: startDate,
      promotion_name: promotionName,
      user_id: userId,
      points, timestamp,
    } = event
    return { groupId, leaderboardId, userRank, paidPlaces, createdAt, endDate, startDate, promotionName, success: true, points, timestamp, userId }
  },

  fetchTableLeaderBoardData: async (gameId, gameBigBlind, tournamentTypeId, tableId) => {
    try {
      const data = self.tableLeaderboardStatsEventCache.find(item => {
        const { big_blinds: bigBlinds = [], mini_game_type_ids: miniGameTypeIds = [], tournament_type_ids: tournamentTypeIds = [] } = item
        if (miniGameTypeIds?.includes(gameId) && bigBlinds?.includes(gameBigBlind) && tournamentTypeIds?.includes(tournamentTypeId)) {
          return item
        }
        return false
      })
      const transformedData = self.transformStatsEventResponse(data)
      transformedData.bigBlind = gameBigBlind
      transformedData.tournamentTypeId = tournamentTypeId
      transformedData.miniGameTypeId = gameId
      self.tableLeaderboardData = { ...self.tableLeaderboardData, [tableId]: transformedData }
      return data
    } catch (err) {
      return { success: false }
    }
  },
  // this function will be common to all the rank page eventually i.e fetchLeaderboardUserLists & fetchMyLeaderboardUserLists will be removed
  fetchTableLeaderBoardUsers: flow(function* (gameType, filter, groupId) {
    try {
      const { date, time } = filter
      const params = { group_id: groupId, start_date: `${date} ${time}`, gameType }
      self.isErrorUserList = false
      self.lastFilter = filter
      const { msg } = yield Api.getLeaderboardUsers(params)
      const {
        userList,
        currentUserData,
        topUsers,
        info,
        updateNote,
        updateDate,
        startDate,
        isPodium,
        isDummyList,
        howItWorks,
      } = msg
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
      self.updateMyLeaderboardUsers(userList)
      return (({ userList, topUsers, currentUserData, ...rest }) => rest)(msg)
    } catch (e) {
      self.isLoadingUserList = false
      self.isErrorUserList = true
      Sentry.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      self.updateMyLeaderboardUsers([])
    }
  }),

  setLeaderboardRankData: (eventData) => {
    self.leaderboardRankData = eventData
  }

  setLeaderboardRankData: (eventData) => {
    self.leaderboardRankData = eventData
  }
})

export const LeaderboardModel = types
  .model('Leaderboard', {
    filterDetails: types.optional(LeaderboardListFilterModel, {}),
    finishedLeaderboardFilterDetails: types.optional(FinishedLeaderboardListFilterModel, {}),
  })
  .extend(withRootStore)
  .actions(leaderboardActions)
  .volatile(() => ({
    isLoading: false,
    isLoadingUserList: false,
    cashLeaderboardData: [],
    totalCashPromotionWinnings: 0,
    cashLeaderboardRankings: {},
    tournamentLeaderboardData: [],
    lastFilter: {},
    isPodium: false,
    isErrorUserList: false,
    finishedLeaderboards: [],
    selectedIndex: 0,
    leaderboardUserList: [],
    currentUser: {},
    topUsers: {},
    info: '',
    startDate: '',
    updateNote: '',
    updateDate: '',
    isDummyList: false,
    howItWorks: '',
    pointCriteria: 'coins',
    userEarningDetails: {},
    winningLedger: { totalRecords: 0, list: [] },
    ledgerItemsOffset: 0,
    tableLeaderboards: {},
    leaderboardLastUpdated: {
      cash: 0,
      tournament: 0
    },
    leaderboardRankData: null,
    myLeaderboardData: {},
    tableLeaderboardData: {},
    tableLeaderboardStatsEventCache: null
    leaderboardRankData: null,
    myLeaderboardData: {},
    tableLeaderboardData: {},
    tableLeaderboardStatsEventCache: null
  }))
  .views((self) => ({
    get filteredCashLeaderBoard() {
      return self.filterDetails.filter(self.cashLeaderboardData)
    },

    get filteredFinishedLeaderBoard() {
      return self.finishedLeaderboardFilterDetails.filter(self.finishedLeaderboards)
    },

    get filteredStakes() {
      return self.filterDetails.filterStakes(self.cashLeaderboardData)
    },

    get myRecentLeaderboards() {
      return self.myLeaderboardData?.recentLeaderboard || []
    },
    get myCurrentLeaderboards() {
      return self.myLeaderboardData?.currentLeaderboard || []
    },
    get myMostLeaderboards() {
      return self.filterDetails.filterMostLeaderboard(self.myLeaderboardData?.mostLeaderboard || []) || []
    },
    get filteredPromotions() {
      return self.filterDetails.filterPromotions(self.cashLeaderboardData)
    },
    get filteredLeaderboards() { // leaderboards without time filters
      return self.filterDetails.filterLeaderboards(self.cashLeaderboardData)
    }
  }))
