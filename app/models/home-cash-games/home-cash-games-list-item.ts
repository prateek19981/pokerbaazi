import { Instance, types } from 'mobx-state-tree'
import { translate } from '../../i18n'

export const HomeCashGamesListItemModel = types.model('HomeCashGamesListItemModel', {
  id: types.identifier,
  gameId: 0,
  coinType: 0,
  bigBlind: 0,
  smallBlind: 0,
  playersCount: 0,
  minBuyIn: 0,
  listType: 'cashGame'
})
  .views(self => ({
    get gameTitle() {
      return translate(`gameVariants.variant-${self.gameId}`).toUpperCase()
    }
  }))

export interface HomeCashGamesListItem extends Instance<typeof HomeCashGamesListItemModel> {}
