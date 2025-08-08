import { API_GAME_TYPES, HAND_HISTORY_FILTER_TYPES, HAND_HISTORY_WINNINGS_FILTER_VALUES } from '@constants'

import { Api, Logger, OFPHandHistoryListResponse, TableHandHistoryOFCRequest, TableHandHistoryOFCResponse } from '@services'
import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@utils'
import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

const dateFormat = DATE_FORMAT.YYYY_MM_DD
interface HandHistoryRequest {
  game_type: string
  internal_ref_no: string
  offset?: number
  tournament_id?: number
  sort_by?: string
}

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
  tourTypeId: 0
}
export const GamingHistoryModel = types
  .model('GamingHistory')
  .extend(withRootStore)
  .volatile(() => ({
    gameType: '',
    tableHistory: {
      [API_GAME_TYPES.CASH]: [],
      [API_GAME_TYPES.TOURNAMENT]: []
    },
    cashGameTableHistoryList: [],
    tournamentGameTableHistoryList: [],
    selectedHandIndex: 0,
    sessionData: {},
    totalRecords: {
      [API_GAME_TYPES.CASH]: 0,
      [API_GAME_TYPES.TOURNAMENT]: 0
    },
    offsets: {
      [API_GAME_TYPES.CASH]: 0,
      [API_GAME_TYPES.TOURNAMENT]: 0
    },
    selectedFilters: {
      [API_GAME_TYPES.CASH]: { date: 'lastSevenDays' },
      [API_GAME_TYPES.TOURNAMENT]: { date: 'lastSevenDays' },
      [API_GAME_TYPES.OFP]: { date: 'lastSevenDays' }
    },
    sessionSelectedFilters: {
      [API_GAME_TYPES.CASH]: {
        sessionSortByWinningsHighToLow: false
      }
    },
    handsData: {},
    filters: {
      date: {
        today: {
          key: 'today',
          label: 'Today',
          fromDate: formatDate(null, dateFormat),
          toDate: formatDate(null, dateFormat)
        },
        yesterday: {
          key: 'yesterday',
          label: 'Yesterday',
          fromDate: subtractFromDate(null, 1, TIME_HANDS.DAYS, dateFormat),
          toDate: subtractFromDate(null, 1, TIME_HANDS.DAYS, dateFormat)
        },
        lastSevenDays: {
          key: 'lastSevenDays',
          label: 'Last 7 Days',
          fromDate: subtractFromDate(null, 7, TIME_HANDS.DAYS, dateFormat),
          toDate: formatDate(null, dateFormat)
        },
        lastThirtyDays: {
          key: 'lastThirtyDays',
          label: 'Last 30 Days',
          fromDate: subtractFromDate(null, 30, TIME_HANDS.DAYS, dateFormat),
          toDate: formatDate(null, dateFormat)
        }
      }
    }
  }))
  .actions((self) => ({
    getTableHistory: flow(function *(gameType: string, increaseOffset = false) {
      try {
        if (increaseOffset) {
          self.offsets[gameType] = self.offsets[gameType] + 1
        } else {
          self.offsets[gameType] = 0
        }

        const payload = {
          game_type: gameType,
          from_date: self.filters?.date[self.selectedFilters[gameType]?.date]?.fromDate || '',
          to_date: self.filters?.date[self.selectedFilters[gameType]?.date]?.toDate || '',
          offset: self.offsets[gameType],
          limit: 20,
          sort_by: self.selectedFilters[gameType]?.sortByWinningsHighToLow ? HAND_HISTORY_WINNINGS_FILTER_VALUES.HIGH : HAND_HISTORY_WINNINGS_FILTER_VALUES.LOW,
          minigame_type_id: self.selectedFilters[gameType]?.miniGameTypeIds,
          tournament_type_name: self.selectedFilters[gameType]?.tournamentTypeNames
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
    })
  }))
  .actions((self) => ({
    getHandHistory: flow(function *(gameType: string, internalRef: string, increaseOffset = false, tournamentId?: number) {
      try {
        if (increaseOffset) {
          self.offsets[internalRef] = self.offsets[internalRef] + 1
        } else {
          self.offsets[internalRef] = 0
        }

        const payload: HandHistoryRequest = {
          game_type: gameType,
          internal_ref_no: internalRef,
          offset: self.offsets[internalRef],
          sort_by: self.sessionSelectedFilters[gameType]?.sessionSortByWinningsHighToLow ? HAND_HISTORY_WINNINGS_FILTER_VALUES.HIGH : HAND_HISTORY_WINNINGS_FILTER_VALUES.LOW
        }
        if (tournamentId) {
          payload.tournament_id = tournamentId
        }

        const data = yield Api.getHandHistory(payload)

        if (increaseOffset) {
          self.sessionData[internalRef] = {
            gameName: gameType,
            ...data.msg,
            hands: [...self.sessionData[internalRef].hands, ...data.msg.hands]
          }
        } else {
          self.sessionData[internalRef] = { ...initialSessionData, gameName: gameType, ...data.msg }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getHandHistoryFailed', sentryLogText: 'getHandHistory' })
      }
    }),

    getHandHistoryDetail: flow(function *(gameType: string, handId: string | null, gameId: string | null, tournamentTypeId?: string) {
      try {
        const payload: ObjectType = {}

        if (gameType) payload.game_type = gameType
        if (handId) payload.hand_id = handId
        if (gameId) payload.game_id = gameId
        if (tournamentTypeId) payload.tournament_type_id = tournamentTypeId

        const data = yield Api.getHandHistoryDetail(payload)
        self.handsData = { ...self.handsData, [data.msg.handId || handId]: data.msg }
        return self.handsData[data.msg.handId || handId] || {}
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getHandHistoryDetailFailed', sentryLogText: 'getHandHistoryDetail' })
      }
    }),

    setFilter: (gameType: string, filterType: HAND_HISTORY_FILTER_TYPES, filterValue: string | string[] | boolean | undefined): void => {
      const existingFilters = self.selectedFilters[gameType]
      switch (filterType) {
        // For Days Filter
        case HAND_HISTORY_FILTER_TYPES.DATE:
          if (existingFilters?.date !== filterValue) {
            self.selectedFilters = { ...self.selectedFilters, [gameType]: { ...existingFilters, date: filterValue } }
          }
          break

        // For Game Type Filters (For cash, MiniGameTypeIds and for Tournaments, TournamentTypeNames are to be updated
        case HAND_HISTORY_FILTER_TYPES.GAME_TYPE:
          if (gameType === API_GAME_TYPES.CASH)
            self.selectedFilters = { ...self.selectedFilters, [gameType]: { ...existingFilters, miniGameTypeIds: filterValue } }
          else if (gameType === API_GAME_TYPES.TOURNAMENT)
            self.selectedFilters = { ...self.selectedFilters, [gameType]: { ...existingFilters, tournamentTypeNames: filterValue } }
          break

        // For Sort by Winnings High to Low Filter
        case HAND_HISTORY_FILTER_TYPES.SORT_BY:
          self.selectedFilters = { ...self.selectedFilters, [gameType]: { ...existingFilters, sortByWinningsHighToLow: filterValue } }
          break
        default:
          break
      }
    },

    setSessionFilter: (gameType: string, filterType: HAND_HISTORY_FILTER_TYPES, filterValue: boolean): void => {
      const existingFilters = self.sessionSelectedFilters[gameType]
      switch (filterType) {
        case HAND_HISTORY_FILTER_TYPES.SORT_BY:
          self.sessionSelectedFilters = { ...self.sessionSelectedFilters, [gameType]: { ...existingFilters, sessionSortByWinningsHighToLow: filterValue } }
          break
        default:
          break
      }
    },

    resetFilter: (gameType: string): void => {
      self.selectedFilters[gameType] = { date: 'lastSevenDays' }
    },

    resetSessionFilter: (gameType: string): void => {
      self.sessionSelectedFilters[gameType] = { sessionSortByWinningsHighToLow: false }
    }
  }))
  .actions((self) => ({
    getOFPTableHandHistory: flow(function *(tableId: number) {
      try {
        if (tableId) {
          const payload: TableHandHistoryOFCRequest = { tableId }
          const data = yield Api.getTableHandHistoryOFC(payload)
          const result: TableHandHistoryOFCResponse = data?.msg || {}
          return result?.hand_history || []
        } else {
          Logger.log(` Invalid Table Id in getOFPTableHandHistory tableId-${tableId}`)
          return null
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFCTableHistoryFailed', sentryLogText: 'getOFPTableHandHistory' })
        return null
      }
    }),
    getOFPLobbyHistory: flow(function *(gameType: string, increaseOffset = false) {
      try {
        if (increaseOffset) {
          self.offsets[gameType] = self.offsets[gameType] + 1
        } else {
          self.offsets[gameType] = 0
        }

        const payload = {
          fromDate: self.filters?.date[self.selectedFilters[gameType]?.date]?.fromDate || '',
          toDate: self.filters?.date[self.selectedFilters[gameType]?.date]?.toDate || '',
          offset: self.offsets[gameType],
          limit: 20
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
    getOFPHandSession: flow(function *(gameType: string, internalRefNo: string, increaseOffset = false) {
      try {
        if (increaseOffset && self.offsets[internalRefNo] >= 0) {
          self.offsets[internalRefNo] = self.offsets[internalRefNo] + 1
        } else {
          self.offsets[internalRefNo] = 0
        }

        const payload = {
          internalRefNo,
          offset: self.offsets[internalRefNo],
          limit: 20
        }
        const data = yield Api.getOFPHandSession(payload)

        if (increaseOffset) {
          self.sessionData[internalRefNo] = {
            gameName: gameType,
            ...data.msg,
            hands: [...self.sessionData[internalRefNo].hands, ...data.msg.handData]
          }
        } else {
          self.sessionData[internalRefNo] = { ...initialSessionData, gameName: gameType, ...data.msg, hands: data.msg.handData }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFPHandSessionFailed', sentryLogText: 'getOFPHandSession' })
      }
    }),
    getOFPHandHistoryDetail: flow(function *(handId: string) {
      try {
        if (!self.handsData[handId]) {
          const payload = { handId }
          const data = yield Api.getOFPHandHistoryDetail(payload)
          self.handsData = { ...self.handsData, [handId]: { ...data.msg } }
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOFPHandHistoryDetailFailed', sentryLogText: 'getOFPHandHistoryDetail' })
      }
    })
  }))
  .actions(() => ({
    getTaggedHands: flow(function *(handIdList: Array<string>, handType: string) {
      try {
        const payload: { hand_ids: Array<string>; hand_type: string } = { hand_ids: handIdList, hand_type: handType }
        const data = yield Api.getTaggedHands(payload)
        return data?.msg || {}
      } catch (error) {
        Logger.error(`GamingHistoryModel::getTaggedHands error: ${error}`, error)
      }
      return {}
    })
  }))
