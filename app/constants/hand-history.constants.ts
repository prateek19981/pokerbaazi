import { colors } from '@theme'
import { JSX } from 'react'
import { TableHistoryList } from '../screens/drawer-hand-history/components'
import { SNACKBAR_STATUS } from './snackbar-dialog.constants'
import { API_GAME_TYPES } from './games.constants'
import { ToasterPriority } from './toaster.constants'
import { HAND_HISTORY_TABS } from './navigation.constants'
import { SnackbarData } from 'app/models/toaster'

export enum SortingFilterDays {
  today = 'Today',
  yesterday = 'Yesterday',
  lastSevenDays = 'Last 7 Days',
  lastThirtyDays = 'Last 30 Days',
}

type HandHistoryTabType = {
  name: string
  component: JSX.Element | ((props: { gameType: string }) => JSX.Element)
  options: { title: string }
  initialProps: { gameType: string }
}

export const HAND_HISTORY_TABS_CONFIG: HandHistoryTabType[] = [
  {
    name: HAND_HISTORY_TABS.cashGames.name,
    component: TableHistoryList,
    options: { title: HAND_HISTORY_TABS.cashGames.label },
    initialProps: { gameType: API_GAME_TYPES.CASH }
  },
  {
    name: HAND_HISTORY_TABS.tournaments.name,
    component: TableHistoryList,
    options: { title: HAND_HISTORY_TABS.tournaments.label },
    initialProps: { gameType: API_GAME_TYPES.TOURNAMENT }
  },
  {
    name: HAND_HISTORY_TABS.ofp.name,
    component: TableHistoryList,
    options: { title: HAND_HISTORY_TABS.ofp.label },
    initialProps: { gameType: API_GAME_TYPES.OFP }
  }
]

export const DAYS_FILTER = [
  {
    name: 'today',
    label: SortingFilterDays.today
  },
  {
    name: 'yesterday',
    label: SortingFilterDays.yesterday
  },
  {
    name: 'lastSevenDays',
    label: SortingFilterDays.lastSevenDays
  },
  {
    name: 'lastThirtyDays',
    label: SortingFilterDays.lastThirtyDays
  }
]

export const MINI_GAME_ID_MAPPING = {
  1: { name: 'HOLD`EM', color: colors.palette.blue04 }, // Holdem
  2: { name: '4 PLO', color: colors.palette.redC21 }, // PLO-4
  17: { name: '5 PLO', color: colors.palette.brown347 }, // PLO-5
  20: { name: '6 PLO', color: colors.palette.green137 }, // PLO-6
  21: { name: 'SUPER HOLD`EM', color: colors.palette.brown61A } // Superholdem
}

export const TOASTER_DATA: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: 'Hand ID Copied'
}

export const TOASTER_OPTIONS: SnackbarOptions = {
  translate: false,
  priority: ToasterPriority.HIGH
}

export const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}

export const HAND_HISTORY_HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

export const HAND_SESSION_ITEM_HEIGHT = 178

export const HAND_HISTORY_LIST_PADDING_BOTTOM = 100

export const HAND_INFO_FILTER_OPTIONS = {
  preflop: { name: 'preFlop', label: 'Pre-Flop' },
  flop: { name: 'flop', label: 'Flop' },
  turn: { name: 'turn', label: 'Turn' },
  river: { name: 'river', label: 'River' },
  overview: { name: 'overview', label: 'Overview' }
}

export const HAND_HISTORY_CASH_GAMES_FILTERS = [
  {
    name: 'texas',
    label: 'Hold`em'
  },
  {
    name: 'plo',
    label: 'PLO'
  },
  {
    name: 'superholdem',
    label: 'Super Hold`em'
  }
]

export const HAND_HISTORY_TOURNAMENT_FILTERS = [
  {
    name: 'tournament',
    label: 'Tournament'
  },
  {
    name: 'sng',
    label: 'SNG'
  },
  {
    name: 'freerolls',
    label: 'Freerolls'
  }
]

export enum HAND_HISTORY_FILTER_TYPES  {
  DATE = 'date',
  GAME_TYPE = 'game_type',
  SORT_BY = 'sort_by',
}

export enum HAND_HISTORY_WINNINGS_FILTER_VALUES {
  HIGH = 'high',
  LOW = ''
}

export enum HAND_HISTORY_FILTER_MINI_GAME_TYPES {
  texas = '1',
  plo = '2,17,18,20',
  superholdem = '21'
}
