import { Instance, types } from 'mobx-state-tree'

/**
 * Cash game table item model.
 */
export const HomeCashGamesTablesItemModel = types.model('HomeCashGamesTablesItemModel').props({
  id: types.identifier,
  averageStack: 0,
  runItTwice: false,
  currentPlayersCount: 0,
  maxPlayersCount: 0,
  roomId: 0,
  tourneyId: 0,
  serverId: 0,
  gameType: 1,
  isAnonymous: false,
  isPrivate: false,
  straddle: false,
  tournamentName: '',
  smallBlind: 0,
  bigBlind: 0,
  lobbyId: 1,
  serverUrl: '',
})

type CashGamesTableItemType = Instance<typeof HomeCashGamesTablesItemModel>

export interface CashGamesTableItem extends CashGamesTableItemType {}
