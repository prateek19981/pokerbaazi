import { Instance, SnapshotOut, types } from 'mobx-state-tree'

/**
 * Cash games screen list item model.
 */
export const CashGamesItemModel = types.model('CashGamesListItem').props({
  id: types.identifier,
  gameId: 0,
  coinType: 0,
  bigBlind: 0,
  smallBlind: 0,
  playersCount: 0,
  minBuyIn: 0,
})
type CashGamesItemType = Instance<typeof CashGamesItemModel>

type LobbyCashGamesItemSnapshotType = SnapshotOut<typeof CashGamesItemModel>
