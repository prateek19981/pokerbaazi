import { Sentry } from '@services'
import { flow, types } from 'mobx-state-tree'
import moment from 'moment'
import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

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
      rank: 0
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
          const todayDate = moment().format(dateFormat)
          return { fromDate: todayDate, toDate: todayDate }
        }
        case 'Yesterday': {
          const yesterdayDate = moment().subtract(1, 'days').format(dateFormat)
          return { fromDate: yesterdayDate, toDate: yesterdayDate }
        }
        case 'Last 7 Days': {
          const fromDate = moment().subtract(7, 'days').format(dateFormat)
          const toDate = moment().subtract(0, 'days').format(dateFormat)
          return { fromDate, toDate }
        }
        case 'Last 30 Days': {
          const fromDate = moment().subtract(30, 'days').format(dateFormat)
          const toDate = moment().subtract(0, 'days').format(dateFormat)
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
          { key: 'offset', value: self.offsets[game] }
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
        Sentry.log(`Get table history: ${
          {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
          }
        }`)
        self.isTableHistoryLoading = { ...self.isTableHistoryLoading, [game]: false }
        self.isTableHistoryAppending = { ...self.isTableHistoryAppending, [game]: false }
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getTableHistoryFailed',
        })
      }
    }),
  })).actions((self) => ({

    getHandHistory: flow(function* (screenId: string) {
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
        Sentry.log(`Get hand history: ${{
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
        }}`)
        self.isHandHistoryLoading = false
        self.isHandSessionHistoryAppending = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getHandHistoryFailed',
        })
      }
    }),

    getHandHistoryDetail: flow(function* (screenId: string) {
      try {
        self.isHandHistoryDetailLoading = true
        const payload = [
          { key: 'game_type', value: self.gameType },
          { key: 'hand_id', value: self.handsHistory.hands[self.selectedHandIndex].handId }
        ]
        const data = yield Api.getHandHistoryDetail(payload)
        const { msg } = data
        const { summaryList, detailList } = msg
        self.handHistorySummaryList = summaryList
        self.handHistoryDetail = detailList
        self.isHandHistoryDetailLoading = false
      } catch (error) {
        Sentry.log(`Get hand history details: ${{
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
        }}`)
        self.isHandHistoryDetailLoading = false
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getHandHistoryDetailFailed',
        })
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
