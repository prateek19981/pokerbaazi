import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { formatDate, subtractFromDate, TIME_HANDS } from '@utils'

export const GamingHistoryModel = types
  .model('GamingHistory')
  .extend(withRootStore)
  .volatile(() => ({
    gameType: '',
    cashGameTableHistoryList: [],
    tournamentGameTableHistoryList: [],
    selectedInternalRef: '',
    selectedHandIndex: 0,
    handsHistory: {
      totalRecords: 0,
      blinds: '',
      buyIn: '',
      gameType: '',
      miniGamesTypeId: 0,
      startDateTime: '',
      tournamentName: '',
      winLoss: '',
      hands: [],
      rank: 0,
      tourTypeId: 0,
    },
    handHistorySummaryList: [],
    handHistoryDetail: {
      flop: {
        tableCards: [],
        usersAction: []
      },
      preFlop: {
        tableCards: [],
        usersAction: []
      },
      river: {
        tableCards: [],
        usersAction: []
      },
      turn: {
        tableCards: [],
        usersAction: []
      }
    },
    totalRecords: {
      cash: 0,
      tournament: 0,
      session: 0
    },
    offsets: {
      cash: 0,
      tournament: 0,
      session: 0
    },
    isTableHistoryLoading: {
      cash: false,
      tournament: false
    },
    isTableHistoryAppending: {
      cash: false,
      tournament: false
    },
    isHandHistoryLoading: false,
    isHandSessionHistoryAppending: false,
    isHandHistoryDetailLoading: false,
    selectedFilter: {}
  }))
  .actions((self) => ({
    setGameType: (gameType: string) => {
      self.gameType = gameType
    },
    setSelectedInternalRef: (handRefId: string) => {
      self.selectedInternalRef = handRefId
    },
    setSelectedHandIndex: (index: number) => {
      self.selectedHandIndex = index
    },
    increaseOffset: (offsetKey) => {
      self.offsets[offsetKey] = self.offsets[offsetKey] + 1
    },
    resetOffset: (offsetKey) => {
      self.offsets[offsetKey] = 0
    },

    getFromToDate: (selectedFilter) => {
      const dateFormat = 'YYYY-MM-DD'
      switch (selectedFilter) {
        case 'Today': {
          const todayDate = formatDate( null, dateFormat)
          return { fromDate: todayDate, toDate: todayDate }
        }
        case 'Yesterday': {
          const yesterdayDate = subtractFromDate(null, 1, TIME_HANDS.DAYS, dateFormat)
          return { fromDate: yesterdayDate, toDate: yesterdayDate }
        }
        case 'Last 7 Days': {
          const fromDate = subtractFromDate(null, 7, TIME_HANDS.DAYS, dateFormat)
          const toDate = subtractFromDate(null, 0, TIME_HANDS.DAYS, dateFormat)
          return { fromDate, toDate }
        }
        case 'Last 30 Days': {
          const fromDate = subtractFromDate(null, 30, TIME_HANDS.DAYS, dateFormat)
          const toDate = subtractFromDate(null, 0, TIME_HANDS.DAYS, dateFormat)
          return { fromDate, toDate }
        }
        default: return { fromDate: '', toDate: '' }
      }
    },

    getTableHistory: flow(function* (screenId: string, game: string) {
      try {
        const isOffsetIncreased = self.offsets[game] > 0
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: !isOffsetIncreased }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: isOffsetIncreased }
        const { fromDate = '', toDate = '' } = self.selectedFilter[game] || {}
        const payload = [
          { key: 'game_type', value: game },
          { key: 'from_date', value: fromDate },
          { key: 'to_date', value: toDate },
          { key: 'offset', value: self.offsets[game] },
          { key: 'limit', value: 20 }
        ]
        const data = yield Api.getTableHistory(payload)
        const { msg } = data
        const { gameType, cashGameTableList, tournamentGameTableList, totalRecords } = msg
        if (gameType === 'cash') {
          self.cashGameTableHistoryList = isOffsetIncreased ? self.cashGameTableHistoryList.concat(cashGameTableList) : cashGameTableList
          self.totalRecords.cash = totalRecords
        } else if (gameType === "tournament") {
          self.tournamentGameTableHistoryList = isOffsetIncreased ? self.tournamentGameTableHistoryList.concat(tournamentGameTableList) : tournamentGameTableList
          self.totalRecords.tournament = totalRecords
        }
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: false }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: false }
      } catch (error) {
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: false }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: false }
        self.rootStore.showApiError({ error, defaultError: 'getTableHistoryFailed', sentryLogText: 'getTableHistory' })
      }
    }),
  })).actions((self) => ({

    getHandHistory: flow(function* () {
      try {
        const isOffsetIncreased = self.offsets.session > 0
        self.isHandHistoryLoading = !isOffsetIncreased
        self.isHandSessionHistoryAppending = isOffsetIncreased
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'internal_ref_no', value: self.selectedInternalRef },
          { key: 'offset', value: self.offsets.session }
        ]
        const data = yield Api.getHandHistory(payload)
        const { msg } = data
        if (isOffsetIncreased) {
          const hands = self.handsHistory.hands.concat(msg.hands)
          self.handsHistory = { ...msg, hands }
        } else {
          self.handsHistory = msg
        }
        self.isHandHistoryLoading = false
        self.isHandSessionHistoryAppending = false
      } catch (error) {
        self.isHandHistoryLoading = false
        self.isHandSessionHistoryAppending = false
        self.rootStore.showApiError({ error, defaultError: 'getHandHistoryFailed', sentryLogText: 'getHandHistorys' })
      }
    }),

    getHandHistoryDetail: flow(function* () {
      try {
        self.isHandHistoryDetailLoading = true
        const payload = [
          { key: 'game_type', value: (self.handsHistory.tourTypeId === 13 ? 'zoompoker' : self.gameType) },
          { key: 'hand_id', value: self.handsHistory.hands[self.selectedHandIndex].handId },
        ]
        const data = yield Api.getHandHistoryDetail(payload)
        const { msg } = data
        const { summaryList, detailList } = msg
        self.handHistorySummaryList = summaryList
        self.handHistoryDetail = detailList
        self.isHandHistoryDetailLoading = false
      } catch (error) {
        self.isHandHistoryDetailLoading = false
        self.rootStore.showApiError({ error, defaultError: 'getHandHistoryDetailFailed', sentryLogText: 'getHandHistoryDetail' })
      }
    }),

    setFilter: flow(function*(screenId, selectedFilter: string, gameType?: string) {
      if (gameType && !self.gameType) self.setGameType(gameType)
      if (self.selectedFilter[self.gameType] !== selectedFilter) {
        const { fromDate, toDate } = self.getFromToDate(selectedFilter)
        self.selectedFilter = {
          ...self.selectedFilter,
          [self.gameType]: { value: selectedFilter, fromDate, toDate }
        }
        self.offsets[self.gameType] = 0
        yield self.getTableHistory(screenId, self.gameType)
      }
    })

  }))
export type GamingHistoryStoreType = typeof GamingHistoryModel.Type;
