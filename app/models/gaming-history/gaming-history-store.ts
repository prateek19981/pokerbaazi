import { flow, types } from 'mobx-state-tree'

import { Api, ErrorHandler, OFPHandHistoryListResponse, TableHandHistoryOFCRequest, TableHandHistoryOFCResponse } from '@services'
import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@utils'
import { API_GAME_TYPES } from '@constants'

import { withRootStore } from '../../models/extensions/with-root-store'

const dateFormat = DATE_FORMAT.YYYY_MM_DD

const initialSessionData = {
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
}
export const GamingHistoryModel = types
  .model('GamingHistory')
  .extend(withRootStore)
  .volatile(() => ({
    gameType: '',
    tableHistory: {
      [API_GAME_TYPES.CASH]: [],
      [API_GAME_TYPES.TOURNAMENT]: [],
    },
    cashGameTableHistoryList: [],
    tournamentGameTableHistoryList: [],
    selectedHandIndex: 0,
    sessionData: {},
    totalRecords: {
      [API_GAME_TYPES.CASH]: 0,
      [API_GAME_TYPES.TOURNAMENT]: 0,
    },
    offsets: {
      [API_GAME_TYPES.CASH]: 0,
      [API_GAME_TYPES.TOURNAMENT]: 0,
    },
    selectedFilters: {
      [API_GAME_TYPES.CASH]: 'today',
      [API_GAME_TYPES.TOURNAMENT]: 'today',
      [API_GAME_TYPES.OFP]: 'today',
    },
    handsData: {},
    filters: {
      today: {
        key: 'today',
        label: 'Today',
        fromDate: formatDate(null, dateFormat),
        toDate: formatDate(null, dateFormat),
      },
      yesterday: {
        key: 'yesterday',
        label: 'Yesterday',
        fromDate: subtractFromDate(null, 1, TIME_HANDS.DAYS, dateFormat),
        toDate: subtractFromDate(null, 1, TIME_HANDS.DAYS, dateFormat),
      },
      lastSevenDays: {
        key: 'lastSevenDays',
        label: 'Last 7 Days',
        fromDate: subtractFromDate(null, 7, TIME_HANDS.DAYS, dateFormat),
        toDate: formatDate(null, dateFormat),
      },
      lastThirtyDays: {
        key: 'lastThirtyDays',
        label: 'Last 30 Days',
        fromDate: subtractFromDate(null, 30, TIME_HANDS.DAYS, dateFormat),
        toDate: formatDate(null, dateFormat),
      },
    },
  }))
  .actions((self) => ({
    getTableHistory: flow(function* (gameType: string, increaseOffset = false) {
      try {
        if (increaseOffset) {
          self.offsets[gameType] = self.offsets[gameType] + 1
        } else {
          self.offsets[gameType] = 0
        }

        const payload = {
          game_type: gameType,
          from_date: self.filters[self.selectedFilters[gameType]]?.fromDate || '',
          to_date: self.filters[self.selectedFilters[gameType]]?.toDate || '',
          offset: self.offsets[gameType],
          limit: 20,
        }
        const data = yield Api.getTableHistory(payload)

        const { tableList, totalRecords } = data.msg

        self.totalRecords[gameType] = totalRecords
        if (increaseOffset) {
          self.tableHistory = { ...self.tableHistory, [gameType]: [...self.tableHistory[gameType], ...tableList] }
        } else {
          self.tableHistory = { ...self.tableHistory, [gameType]: tableList }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getTableHistoryFailed', sentryLogText: 'getTableHistory' })
      }
    }),
  }))
  .actions((self) => ({
    getHandHistory: flow(function* (gameType: string, internalRef: string, increaseOffset = false) {
      try {
        if (increaseOffset && self.offsets[internalRef]) {
          self.offsets[internalRef] = self.offsets[internalRef] + 1
        } else {
          self.offsets[internalRef] = 0
        }

        const payload = {
          game_type: gameType,
          internal_ref_no: internalRef,
          offset: self.offsets.session,
        }
        const data = yield Api.getHandHistory(payload)
        if (increaseOffset) {
          self.sessionData[internalRef] = {
            gameName: gameType,
            ...data.msg,
            hands: [...self.sessionData[internalRef].hands, ...data.msg.hands],
          }
        } else {
          self.sessionData[internalRef] = { ...initialSessionData, gameName: gameType, ...data.msg }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getHandHistoryFailed', sentryLogText: 'getHandHistory' })
      }
    }),

    getHandHistoryDetail: flow(function* (gameType: string, handId: string, gameId: string, tournamentTypeId: string) {
      try {
        const payload: any= {}

        if (gameType) payload.game_type = gameType
        if (handId) payload.hand_id = handId
        if(gameId) payload.game_id = gameId
        if(tournamentTypeId) payload.tournament_type_id = tournamentTypeId

        const data = yield Api.getHandHistoryDetail(payload)
        self.handsData = { ...self.handsData, [data.msg.handId || handId]: data.msg }
        return self.handsData[data.msg.handId || handId] || {}
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getHandHistoryDetailFailed', sentryLogText: 'getHandHistoryDetail' })
      }
    }),

    setFilter: flow(function* (gameType: string, selectedFilter: string) {
      if (self.selectedFilters[gameType] !== selectedFilter) {
        self.selectedFilters = { ...self.selectedFilters, [gameType]: selectedFilter }
      }
    }),

    resetFilter: (gameType:string) => {
      self.selectedFilters[gameType] = 'today'
    },
  }))
  .actions((self) => ({
    getOFPTableHandHistory: flow(function* (tableId: number) {
      try {
        if (tableId) {
          const payload: TableHandHistoryOFCRequest = { tableId }
          const data = yield Api.getTableHandHistoryOFC(payload)
          const result: TableHandHistoryOFCResponse = data?.msg || {}
          return result?.hand_history || []
        } else {
          ErrorHandler.log(` Invalid Table Id in getOFPTableHandHistory tableId-${tableId}`)
          return null
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFCTableHistoryFailed', sentryLogText: 'getOFPTableHandHistory' })
        return null
      }
    }),
    getOFPLobbyHistory: flow(function* (gameType: string, increaseOffset = false) {
      try {
        if (increaseOffset) {
          self.offsets[gameType] = self.offsets[gameType] + 1
        } else {
          self.offsets[gameType] = 0
        }

        const payload = {
          fromDate: self.filters[self.selectedFilters[gameType]]?.fromDate || '',
          toDate: self.filters[self.selectedFilters[gameType]]?.toDate || '',
          offset: self.offsets[gameType],
          limit: 20,
        }

        const data = yield Api.getOFPLobbyHistory(payload)

        const { list: tableList, totalRecords }: OFPHandHistoryListResponse = data.msg

        self.totalRecords[gameType] = totalRecords
        if (increaseOffset) {
          self.tableHistory = { ...self.tableHistory, [gameType]: [...self.tableHistory[gameType], ...tableList] }
        } else {
          self.tableHistory = { ...self.tableHistory, [gameType]: tableList }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFPLobbyHistoryFailed', sentryLogText: 'getOFPLobbyHistory' })
      }
    }),
    getOFPHandSession: flow(function* (gameType: string, internalRefNo: string, increaseOffset = false) {
      try {
        if (increaseOffset && self.offsets[internalRefNo] >= 0) {
          self.offsets[internalRefNo] = self.offsets[internalRefNo] + 1
        } else {
          self.offsets[internalRefNo] = 0
        }

        const payload = {
          internalRefNo: internalRefNo,
          offset: self.offsets[internalRefNo],
          limit: 20
        }
        const data = yield Api.getOFPHandSession(payload)

        if (increaseOffset) {
          self.sessionData[internalRefNo] = {
            gameName: gameType,
            ...data.msg,
            hands: [...self.sessionData[internalRefNo].hands, ...data.msg.handData],
          }
        } else {
          self.sessionData[internalRefNo] = { ...initialSessionData, gameName: gameType, ...data.msg, hands: data.msg.handData }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFPHandSessionFailed', sentryLogText: 'getOFPHandSession' })
      }
    }),

    getOFPHandHistoryDetail: flow(function* (handId: string) {
      try {
        if (!self.handsData[handId]) {
          const payload = { handId }
          const data = yield Api.getOFPHandHistoryDetail(payload)
          self.handsData = { ...self.handsData, [handId]: { ...data.msg } }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFPHandHistoryDetailFailed', sentryLogText: 'getOFPHandHistoryDetail' })
      }
    }),
  }))
