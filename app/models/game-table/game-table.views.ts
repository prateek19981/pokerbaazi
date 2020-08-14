import { getParent } from 'mobx-state-tree'
import { RootStore } from '@app/models'

export const tableViews = self => ({
  get lobbyConnector() {
    return getParent<RootStore>(self, 2).lobbyConnector
  },
  get tableConnector() {
    return self.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
  },
})
