import { flow, types } from 'mobx-state-tree'
import {
  getFirebaseAuthInstance,
  getFirebaseCustomClaimsUserId,
  initFirebase,
} from '../../services/firebase-oauth/react-hooks/firebase-config'
import ApiService from '../../services/account-api/network/api-service'

export const withNewAuthentication = (self) => {

  return {
    actions: {

      newInit: flow(function* () {
        yield initFirebase()
      }),

      newCheck: flow(function* (force = false) {

        if (!self.isVerified || force) {
          self.isVerified = false

          const gameUserId = yield getFirebaseCustomClaimsUserId(self.user)

          if (gameUserId) {
            // Firebase user is presents and user signed in using custom token

            const firebaseIdToken = yield self.user.getIdToken(force)

            // Create REST client and consider dynamic config
            self.env.loginApi.setup()
            const gameTokenResponse = yield self.env.loginApi.getGameToken(firebaseIdToken, gameUserId)

            if (gameTokenResponse?.kind === 'ok' && gameTokenResponse?.data?.['game_auth_token']) {

              const gameAuthToken = gameTokenResponse?.data?.['game_auth_token']

              const lobbyConnector = self.env.getLobbyConnector({ SESSION_ID: gameAuthToken, USER_ID: Number(gameUserId) })

              lobbyConnector.removeAllListeners('error')
              lobbyConnector.on('error', data => self.eject())

              lobbyConnector.detachEventHandler()
              lobbyConnector.attachEventHandler(event => event === 'lobby-auto-logout' && self.eject())

              try {

                // Now we're using an update tocken check on the server side (when client tries to
                // establish a connection). For now we assume that same approach is used at the backend,
                // which means: SERVER WILL TELL US TOKEN ISN'T VALID BY REJECTING A CONNECT (catch block).

                // An improvement point is to make this server-client communication more explicit.

                // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
                // What about using REST API for the same?

                yield lobbyConnector.connect()

              } catch (err) {

                lobbyConnector && lobbyConnector.disconnect()

                yield self.reset(true, false)

                return false

              }

              self.userId = Number(gameUserId)
              self.sessionId = gameAuthToken

              self.userNickname = gameTokenResponse.data?.['user_details']?.['username']
              self.avatarId = gameTokenResponse.data?.['user_settings']?.['avatar_id']

              // Should send a getUserInfo request to server after successful lobby socket connection
              try {
                yield lobbyConnector.getUserInfo(4, gameAuthToken, 2, 1, gameAuthToken, 1)
              } catch (error) {
                yield self.reset(true, false)
                return false
              }

              self.isLoggedIn = true
              self.autoLogout = false
              self.isVerified = true

              ApiService.getInstance(self.userId) // Initialize ApiService

              return true

            }

          }

          yield self.reset(true, false)

        }

        return false

      }),

      newLogout: flow(function* () {

        // Create REST client and consider dynamic config
        self.env.loginApi.setup()

        // Logout from firebase
        yield getFirebaseAuthInstance().auth().signOut()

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
