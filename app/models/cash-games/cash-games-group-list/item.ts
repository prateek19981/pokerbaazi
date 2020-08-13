import { Instance, SnapshotOut, SnapshotOrInstance, types } from 'mobx-state-tree'

/**
 * Cash games list item model.
 */
export const CashGamesItemModel = types.model({
  id: types.identifier,
  gameId: 0,
  coinType: 0,
  bigBlind: 0,
  smallBlind: 0,
  playersCount: 0,
  minBuyIn: 0,
})

export type CashGamesItemType = Instance<typeof CashGamesItemModel>

export type CashGamesItemSnapshotType = SnapshotOut<typeof CashGamesItemModel>

export type CashGamesItemSnapshotOrInstanceType = SnapshotOrInstance<typeof CashGamesItemModel>
