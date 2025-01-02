import { API_GAME_TYPES, HAND_HISTORY_FILTER_TYPES, HAND_HISTORY_WINNINGS_FILTER_VALUES } from '@constants'
import { Api } from '@services'
import { DATE_FORMAT, formatDate, subtractFromDate, TIME_HANDS } from '@utils'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'

export enum EV_SAVINGS_TYPE {
  DATE = 'date',
  GAME_TYPE = 'game_type',
  SORT_BY = 'sort_by',
  OFFSET = 'offset',
  EXTENDED_LIST = 'extended',
}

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
  tourTypeId: 0
}

export const EVSavingsModel = types
  .model('EVSavings')
  .extend(withRootStore)
  .volatile(() => ({
    tableHistory: [],
    totalRecords: 0,
    evSavings: 0,
    isEvUser: false,
    selectedFilters: {
      date: 'lastSevenDays',
      sortByWinningsHighToLow: HAND_HISTORY_WINNINGS_FILTER_VALUES.LOW,
      miniGameType: [],
      offset: 1,
      prev: 1,
      extended: false
    },
    sessionSelectedFilters: {},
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
    getTableHistory: flow(function *() {
      try {
        const { offset, extended, sortByWinningsHighToLow } = self.selectedFilters
        const limit = extended ? 5 : 3

        const payload = {
          mini_game_type: self.selectedFilters.miniGameType,
          from_date: self.filters?.date?.[self.selectedFilters?.date]?.fromDate || '',
          to_date: self.filters?.date?.[self.selectedFilters?.date]?.toDate || '',
          offset,
          limit,
          sort_by: sortByWinningsHighToLow
            ? HAND_HISTORY_WINNINGS_FILTER_VALUES.HIGH
            : HAND_HISTORY_WINNINGS_FILTER_VALUES.LOW
        }

        const data = yield Api.getEVSavings(payload)
        const { hands, totalRecords, evSavings } = data.msg
        if (!self.totalRecords) {
          self.totalRecords = totalRecords
        }
        self.selectedFilters.prev = self.selectedFilters.offset
        self.evSavings = evSavings
        if (evSavings > 0) {
          self.isEvUser = true
        }
        self.tableHistory = hands
        self.selectedFilters.prev = offset
      } catch (error) {
        self.rootStore.onApiError({
          error,
          defaultError: 'getTableHistoryFailed',
          sentryLogText: 'getTableHistory'
        })
      }
    }),

    setFilter: (filterType: EV_SAVINGS_TYPE, filterValue: string | number | string[] | boolean |undefined): void => {
      switch (filterType) {
        case EV_SAVINGS_TYPE.DATE:
          if (self.selectedFilters.date !== filterValue) {
            self.selectedFilters = { ...self.selectedFilters, date: filterValue }
          }
          break
        case EV_SAVINGS_TYPE.SORT_BY:
          self.selectedFilters = { ...self.selectedFilters, sortByWinningsHighToLow: filterValue }
          break
        case EV_SAVINGS_TYPE.GAME_TYPE:
          self.selectedFilters = { ...self.selectedFilters, miniGameType: filterValue }
          break
        case EV_SAVINGS_TYPE.OFFSET:
          self.selectedFilters = { ...self.selectedFilters, prev: self.selectedFilters.offset, offset: filterValue }
          break
        case EV_SAVINGS_TYPE.EXTENDED_LIST:
          self.selectedFilters = { ...self.selectedFilters, extended: filterValue }
          break
        default:
          break
      }
    },

    resetFilter: (): void => {
      self.selectedFilters = {
        date: 'lastSevenDays',
        sortByWinningsHighToLow: HAND_HISTORY_WINNINGS_FILTER_VALUES.LOW,
        miniGameType: [],
        offset: 1,
        prev: 1,
        extended: true
      }
    }

  }))
