import { Instance, SnapshotOut, types } from 'mobx-state-tree'

/**
 * Cash game table item model.
 */
export const CashGamesTableItemModel = types.model('CashGamesTableItem').props({
  id: 0,
  averageStack: 0,
  runItTwice: false,
  currentPlayersCount: 0,
  maxPlayersCount: 0,
  roomId: 0,
  tournamentId: 0,
  serverId: '0',
  gameType: 1,
  isAnonymous: false,
  straddle: false,
  tournamentName: '',
})

type CashGamesTableItemType = Instance<typeof CashGamesTableItemModel>

export interface CashGamesTableItem extends CashGamesTableItemType {}

type CashGamesTableItemSnapshotType = SnapshotOut<typeof CashGamesTableItemModel>
