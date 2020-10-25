import { types } from 'mobx-state-tree'

export const PlayerStatsModel = types.model('PlayerStats').props({
  'cash-games': 0,
  'tournaments': 0,
  'open-face': 0,
  'freerolls': 0,
  'sit-and-go': 0,
})
