import { Instance, types } from 'mobx-state-tree'

export const HomeCashGamesListItemModel = types.model('HomeCashGamesListItemModel', {
  id: types.identifier,
  gameId: 0,
  coinType: 0,
  bigBlind: 0,
  smallBlind: 0,
  playersCount: 0,
  minBuyIn: 0,
  gameVariant: ''
})

export interface HomeCashGamesListItem extends Instance<typeof HomeCashGamesListItemModel> {}
