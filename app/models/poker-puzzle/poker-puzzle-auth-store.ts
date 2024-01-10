import { flow, Instance, types } from 'mobx-state-tree'
import { Api } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { delay } from '@utils'

const authProps = {
  sessionId: types.maybeNull(types.string),
  userId: types.maybeNull(types.string),
  username: types.maybeNull(types.string),
  isNew: types.maybeNull(types.boolean),
  balance: types.maybeNull(types.number),
}

const authSessionActions = (self) => ({

  connect: flow(function* () {
    try {
      // const gameTokenResponse = yield Api.pokerPuzzleLogin({})
      yield delay(1000)
      const gameTokenResponse = {
        msg: {
          sessionId: "d8cda9e214635d6b399496abd564c8a9d32c0287",
          userId: "123456",
          username: "PokerRushUser",
          isNew: false,
          balance: 33400
        }
      }
      self.sessionId = gameTokenResponse?.msg?.sessionId
      self.userId = gameTokenResponse?.msg?.userId
      self.username = gameTokenResponse?.msg?.username
      self.isNew = gameTokenResponse?.msg?.isNew
      self.balance = gameTokenResponse?.msg?.balance
      return gameTokenResponse?.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'pokerPuzzleAuthFailed', sentryLogText: 'Failed to fetch poker puzzle authentication token' })
      yield self.reset()
      return false
    }
  }),

  disconnect: flow(function* () {
    yield self.reset()
    return true
  }),

  // Reset session validity e.g. when app is minimized
  reset: flow(function* () {
    self.authToken = null
    self.userId = null
  }),
})

export const PokerPuzzleAuthStoreModel = types
  .model('PokerPuzzleAuthStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(authProps)
  .actions(authSessionActions)

export interface PokerPuzzleAuthStore extends Instance<typeof PokerPuzzleAuthStoreModel> {}
