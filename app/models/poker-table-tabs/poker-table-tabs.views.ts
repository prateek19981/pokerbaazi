import { getParent } from 'mobx-state-tree'
import { RootStore } from '@models'

export const pokerTableTabsViews = self => ({
  get lobbyConnector() {
    return getParent<RootStore>(self, 1).lobbyConnector
  },

  get showHideUserActions() {
    return getParent<RootStore>(self, 1).lobbyConnector
  },

  get areAllTablesReady() {
    let flag = true
    const ids = Array.from(self.GameTables.values()).map((table: any) => {
      flag = table.isSocketConnected && flag
    })
    return flag
  },
})
