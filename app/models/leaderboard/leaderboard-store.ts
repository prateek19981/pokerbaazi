import { flow, types } from 'mobx-state-tree'

import { Api, ErrorHandler } from '@services'
import { LeaderboardGameType, SNACKBAR_STATUS, STAKE_TYPES } from '@constants'
import { checkDateInBetween, checkIsAfter, DATE_FORMAT, formatDate, getDateInUTC, getMillis, subtractFromDate, TIME_HANDS } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'
import { LeaderboardListFilterModel } from './leaderboard-list-filter'
import { FinishedLeaderboardListFilterModel } from './finished-leaderboard-list-filter'
import { PromotionData } from 'app/screens/drawer-leaderboard-v2/types'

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
      gameType === 'cash' ? self.cashLeaderboardData[selectedPromotionIndex]?.leaderboardGroup : self.tournamentLeaderboardData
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
        promotionIcon: self.cashLeaderboardData[selectedPromotionIndex]?.promotionIcon,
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
  fetchLeaderboardData: flow(function* (gameType: LeaderboardGameType, hideError = false) {
    const params = { leaderboard_type: gameType, version: '3' }
    try {
      self.isLoading = true
      if (gameType === 'cash') {
        if (self.leaderboardLastUpdated.cash + LEADERBOARD_CACHE_AGE < Date.now()) {
          const { msg } = yield Api.getLeaderboard(params)
          self.cashLeaderboardData = msg.leaderboardList
          self.totalCashPromotionWinnings = msg.totalCashPromotionWinnings
          self.leaderboardLastUpdated.cash = 0
          self.promotions = []
          msg.leaderboardList.forEach((promotion) => {
            self.promotions.push(self.filterDetails.filterLeaderboardPromotions(promotion))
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

  transformResponse: (result) => {
    const { recently, mostly, currently } = result

    const getItem = (item) => ({
      name: item.name,
      description: item?.desc,
      startDate: item?.start_date.split(' ')[0],
      endDate: item?.end_date.split(' ')[0],
      paidPlaces: item.paid_places,
      prizePool: item.prize_pool,
      gameType: item.game_type || null,
      isActive: item.is_active === 'true',
      prize: item.prize,
      startTime: item?.start_time,
      endTime: item?.end_time,
      points: item.points,
      id: item.leaderboard_group_id,
      leaderboardId: item.leaderboard_id,
      intervals: [
        {
          startTime: item.start_time,
          endTime: item.end_time,
        },
      ],
      stakesGroup: item?.stakes_group || 'low',
      userData: { winnings: item?.prize, coins: item?.coins, rank: item?.rank },
      stake: item?.stake?.join(', ') || '',
    })
    const recentLeaderboard = recently.map(getItem)
    const currentLeaderboard = currently.map(getItem)
    const mostLeaderboard = mostly.map(getItem)

    return { recentLeaderboard, currentLeaderboard, mostLeaderboard }
  },

  fetchMyLeaderboards: flow(function* () {
    const params = { filter_type: 'recently,currently,mostly', version: '3' }
    try {
      self.isLoading = true
      const { msg } = yield Api.getMyLeaderboards(params)

      self.myLeaderboardData = msg || {}
      self.myLeaderboardData.mostLeaderboard?.forEach((item) => {
        item.userData.rank = 0
        item.userData.coins = 'N/A'
        item.userData.winnings = 'N/A'
      })
      self.myLeaderboardData.recentLeaderboard?.forEach((item) => {
        item.isActive = false
      })
      self.isLoading = false
    } catch (e) {
      self.isLoading = false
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
    self.filteredLeaderboards.forEach((element) => {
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
      self.userEarningDetails = userEarningDetails?.msg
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
      const { list = [], totalRecords = 0 }: any = leaderboardWinningLedger?.msg || {}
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
              const currentDate = getDateInUTC(new Date())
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
  fetchLeaderboardUserLists: flow(function* (
    gameType: string,
    selectedPromotionIndex: number,
    groupId: string,
    filter?: any,
    overrideParams?: any,
  ) {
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
        pointCriteria,
      } = msg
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
      ErrorHandler.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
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
      ErrorHandler.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      self.updateMyLeaderboardUsers([])
    }
  }),
  fetchLeaderboardDetails: flow(function* (
    leaderboardId: string,
    filter
  ) {
    try {
      const params = {
        leaderboard_id: leaderboardId,
        gameType: 'cash'
      }

      const { msg } = yield Api.getLeaderboardUsers(params)
      self.isErrorUserList = false
      const { userList, currentUserData, topUsers, info, updateNote, updateDate, startDate, isPodium, isDummyList, howItWorks } = msg
      // self.isLoadingUserList = false
      self.lastFilter = filter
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
    } catch (e) {
      // self.isLoadingUserList = false
      self.isErrorUserList = true
      ErrorHandler.log(`Fetch leaderBoard users list by leaderboard id: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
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
      points,
      timestamp,
    } = event
    return {
      groupId,
      leaderboardId,
      userRank,
      paidPlaces,
      createdAt,
      endDate,
      startDate,
      promotionName,
      success: true,
      points,
      timestamp,
      userId,
    }
  },

  fetchTableLeaderBoardData: async (gameId, gameBigBlind, tournamentTypeId, tableId) => {
    try {
      const data = self.tableLeaderboardStatsEventCache.find((item) => {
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
      return (({ userList, topUsers, currentUserData, ...rest }) => rest)(msg)
    } catch (e) {
      self.isLoadingUserList = false
      self.isErrorUserList = true
      ErrorHandler.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      self.updateMyLeaderboardUsers([])
    }
  }),

  setLeaderboardRankData: (eventData) => {
    self.leaderboardRankData = eventData
  },

  setSelectedStake: (selectedStake: typeof STAKE_TYPES) => {
    self.selectedStake = selectedStake
  },

  setSelectedGameFilter: (selectedGame) => {
    self.selectedLeaderboardGameData = self.filterDetails.findSelectedGameLeaderboardData(self.cashLeaderboardData, selectedGame)
  },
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
    userEarningDetails: {
      // Note: keep it as a string value because a loading check is based on data type of this variable
      totalEarnings: '',
    },
    winningLedger: { totalRecords: 0, list: [] },
    ledgerItemsOffset: 0,
    tableLeaderboards: {},
    leaderboardLastUpdated: {
      cash: 0,
      tournament: 0,
    },
    leaderboardRankData: null,
    myLeaderboardData: {} as { recentLeaderboard: Array<any>; currentLeaderboard: Array<any>; mostLeaderboard: Array<any> },
    tableLeaderboardData: {},
    tableLeaderboardStatsEventCache: null,

    promotions: [] as Array<PromotionData>,
    selectedStake: STAKE_TYPES.MICRO,
    selectedLeaderboardGameData: [],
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
    get filteredLeaderboards() {
      // leaderboards without time filters
      return self.filterDetails.filterLeaderboards(self.cashLeaderboardData)
    },

    get promotionsData() {
      const filteredLeaderboards = self.promotions.filter((promotion) => !promotion.isExpired)
      return filteredLeaderboards.sort((a, b) => Number(b.isActive) - Number(a.isActive))
    },

    get myActiveLeaderboardStakeGroup() {
      return (
        self.selectedLeaderboardGameData.find(
          (leaderboardGameData) => leaderboardGameData.isActive && leaderboardGameData?.userDetails?.rank > 0,
        )?.stakesGroup ??
        self.selectedLeaderboardGameData.find((leaderboardGameData) => leaderboardGameData.isActive)?.stakesGroup ??
        'micro'
      )
    },

    get selectedStakeLeaderboardData() {
      return self.selectedLeaderboardGameData.filter((leaderboardGameData) => leaderboardGameData.stakesGroup === self.selectedStake)
    },

    get mySlicedRecentLeaderboards() {
      return self.myLeaderboardData?.recentLeaderboard?.slice(0, 3) || []
    },

    get activePromotionIndex() {
      return self.filterDetails.getActivePromotion(self.cashLeaderboardData)
    },

    get activePromotionType() {
      return self.cashLeaderboardData[self.filterDetails.getActivePromotion(self.cashLeaderboardData)]?.promotionType
    },
  }))
