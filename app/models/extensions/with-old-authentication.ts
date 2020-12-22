import { flow, types } from 'mobx-state-tree'
import ApiService from '../../services/account-api/network/api-service'

export const withOldAuthentication = (self) => {

  return {
    actions: {
      oldLogin: flow(function*(username, password) {

        // Create REST client and consider dynamic config
        self.env.loginApi.setup()

        const loginRestApiResponse = yield self.env.loginApi.login(username, password)
        if (loginRestApiResponse.kind !== 'ok' || !loginRestApiResponse.data) {
          // If loginRestApiResponse is not a string, we should provide our own error message.
          if (typeof loginRestApiResponse === 'string') {
            return new Error(loginRestApiResponse)
          } else if (
            loginRestApiResponse.kind === 'cannot-connect' ||
            loginRestApiResponse.kind === 'timeout' ||
            loginRestApiResponse.kind === 'forbidden') { // VPN, Server forbidden
            return new Error('Could not connect')
          } else {
            return new Error('Wrong username or password')
          }
        }

        const { authToken, userId } = loginRestApiResponse.data
        self.env.getLoginConnector(authToken)
        yield self.env.loginConnector.connect()
        const loginSocketResponse = yield self.env.loginConnector.authenticate(username, password)
        self.env.loginConnector.disconnect()
        delete self.env.loginConnector

        if (!loginSocketResponse || !loginSocketResponse.sessionId) {
          return new Error('Login failed! Could not retrieve loginSocketResponse.sessionId.')
        }

        self.env.getLobbyConnector({
          SESSION_ID: loginSocketResponse.sessionId,
          USERNAME: username,
          USER_ID: userId,
        })

        try {

          // Suppress global error when disconnecting on iPhone/Expo setup.
          self.env.lobbyConnector.removeAllListeners('error')
          self.env.lobbyConnector.on('error', data => self.eject())

          self.env.lobbyConnector.detachEventHandler()
          self.env.lobbyConnector.attachEventHandler((type, event) => event === 'lobby-auto-logout' && self.eject())

          // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
          // What about using REST API for the same?
          yield self.env.lobbyConnector.connect()

        } catch (err) {

          self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
          delete self.env.lobbyConnector
          return err

        }

        yield self.saveCredentials(username, password)

        self.userNickname = loginSocketResponse.userName
        self.avatarId = Number(loginSocketResponse.avatarNumber)
        self.userLevel = loginSocketResponse.loyaltyLevelText
        self.userBalance = Number(loginSocketResponse.realTotalBalance)
        self.sessionId = loginSocketResponse.sessionId
        self.userId = userId
        self.isLoggedIn = true
        self.autoLogout = false
        self.isVerified = true

        ApiService.getInstance(self.userId) // Initialize ApiService

        return true

      }),

      oldCheck: flow(function*(force = false) {

        if (!self.isVerified || force) {

          self.isVerified = false

          if (self.sessionId && self.userId) {

            self.env.getLobbyConnector({
              SESSION_ID: self.sessionId,
              USERNAME: self.userNickname,
              USER_ID: self.userId,
            })

            try {

              // Suppress global error when disconnecting on iPhone/Expo setup.
              self.env.lobbyConnector.removeAllListeners('error')
              self.env.lobbyConnector.on('error', data => self.eject())

              self.env.lobbyConnector.detachEventHandler()
              self.env.lobbyConnector.attachEventHandler(event => event === 'lobby-auto-logout' && self.eject())

              // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
              // What about using REST API for the same?
              yield self.env.lobbyConnector.connect() // This connect is causing additional checks at connector level, maybe verify session from REST API

            } catch (err) {
              self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
              // delete self.env.lobbyConnector
              return false
            }

            self.isLoggedIn = true
            self.autoLogout = false
            self.isVerified = true

            ApiService.getInstance(self.userId) // Initialize ApiService

            return true

          }

          yield self.reset(true, false)

        }

        return false

      }),

      oldLogout: flow(function*() {

        // Create REST client and consider dynamic config
        self.env.loginApi.setup()

        yield self.reset(true, false)
        const result = yield self.env.loginApi.logout('')
        yield self.env.lobbyConnector.logout()
        self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
        delete self.env.lobbyConnector

        return true

      }),
    },
  }
}
