import { types } from 'mobx-state-tree'
import { appSessionDuration } from './app-session-duration-config'

export const AppStateModel = types
  .model('AppStateModel', {
    showInitialHowToPlayPoker: types.optional(types.boolean, true),
    appSessionCount: types.optional(types.number, 0),
    lastSessionTimeStamp: types.optional(types.number, 0),
  })
  .volatile(() => ({
    // REMOVE volatile state and enable the props to persist the state
    isSplashVisible: true,
    isHowToPlayVisible: false,
  }))
  .actions((self) => ({
    setShowInitialHowToPlayPoker: (value: boolean) => {
      if (self.showInitialHowToPlayPoker !== value) {
        self.showInitialHowToPlayPoker = value
      }
    },
    setHowToPlayVisible: (status: boolean) => {
      self.isHowToPlayVisible = status
    },
    checkAppSession: () => {
      const date = Date.now()
      if (date - self.lastSessionTimeStamp > appSessionDuration) {
        self.lastSessionTimeStamp = date
        self.appSessionCount += 1
      }
      return self.lastSessionTimeStamp
    },
    setSplashVisible: (value: boolean) => {
      if (self.isSplashVisible !== value) {
        self.isSplashVisible = value
      }
    },
  }))
