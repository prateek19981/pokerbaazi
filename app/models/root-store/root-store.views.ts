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
    return self.isInternetConnected && self.isAppLoaded && self.OpenGameTables.areAllTablesReady
  },

  get redirectRoute() {
    if (self.isLoggedIn) return 'LobbyNavigator'
    if (self.autoLogout) return 'GuestAutoLogout'
    return config.IS_RELEASE ? 'GuestLoginUsername' : 'AppDebug'
  },
})
