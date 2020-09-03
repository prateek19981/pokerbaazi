import { getParent } from 'mobx-state-tree'
import { RootStore } from '@models'

export const openGameTableViews = self => ({
  get lobbyConnector() {
    return getParent<RootStore>(self, 1).lobbyConnector
  },
  get showTableBlocker() {
    return getParent<RootStore>(self, 1).lobbyConnector
  },
  get showHideUserActions() {
    return getParent<RootStore>(self, 1).lobbyConnector
  },
})
