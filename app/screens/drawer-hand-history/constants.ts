export const GAME_TYPES = {
  'CASH': 'cash',
  'TOURNAMENT': 'tournament',
  'OFC': 'ofc',
  'ZOOM': 'zoompoker'
}

export enum FILTER_TYPE {
  TODAY = 'Today',
  YESTERDAY = 'Yesterday',
  LAST_7_DAYS = 'Last 7 Days',
  LAST_30_DAYS = 'Last 30 Days'
}

export const filters = [
  { name: FILTER_TYPE.TODAY },
  { name: FILTER_TYPE.YESTERDAY },
  { name: FILTER_TYPE.LAST_7_DAYS },
  { name: FILTER_TYPE.LAST_30_DAYS }
]
