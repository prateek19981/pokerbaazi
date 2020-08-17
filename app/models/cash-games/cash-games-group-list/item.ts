import { types } from 'mobx-state-tree'

/**
 * Cash games list item model.
 */
export const CashGamesItemModel = types.model('CashGamesItem', {
  id: types.identifier,
  gameId: 0,
  coinType: 0,
  bigBlind: 0,
  smallBlind: 0,
  playersCount: 0,
  minBuyIn: 0,
})
