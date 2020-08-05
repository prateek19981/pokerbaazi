import { getParent, Instance, types } from 'mobx-state-tree'
import { CashGamesGroupListModel } from './cash-games-group-list/list'
import { CashGamesTableListModel } from './cash-games-table-list/list'
import { RootStore } from '..'

export const CashGamesModel = types
  .model('CashGames')
  .props({
    groups: types.optional(CashGamesGroupListModel, {}),
    tables: types.optional(CashGamesTableListModel, {}),
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<RootStore>(self).lobbyConnector
    },
  }))

export interface CashGames extends Instance<typeof CashGamesModel> {
  lobbyConnector
}
