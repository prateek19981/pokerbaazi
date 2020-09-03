import { getEnv } from 'mobx-state-tree'
import { Environment } from '../environment'
import { LoginConnector } from '@services'
import config from '@config'

export const rootStoreViews = self => ({
  get environment() {
    return getEnv(self) as Environment
  },

  get lobbyConnector() {
    return getEnv(self).getLobbyConnector({
      SESSION_ID: self.sessionId,
      USER_ID: self.userId,
      USERNAME: '',
    })
  },

  get loginConnector(): LoginConnector {
    return getEnv(self).getLoginConnector()
  },

  get isAppReady() {
    // TODO: Had to comment this out, since it blocks whole application because of a missing socket.
    // Lobby socket connects while user logs in, and is not needed when user is viewing AddDebug page,
    // for example.
    //
    // const isLobbyConnected = self.lobbyConnector && self.lobbyConnector.getSocketConnectionState()
    // return self.isAppLoaded && isLobbyConnected && self.OpenGameTables.isAllTablesReady
    return true
  },

  get redirectRoute() {
    if (self.isLoggedIn) return 'LobbyNavigator'
    if (self.autoLogout) return 'GuestAutoLogout'
    return config.IS_RELEASE ? 'GuestLoginUsername' : 'AppDebug'
  },
})
