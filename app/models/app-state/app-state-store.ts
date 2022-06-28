import { types } from 'mobx-state-tree'

const APP_SESSION_DURATION = 1800000

export const AppStateModel = types
  .model('AppStateModel', {
    showInitialHowToPlayPoker: types.optional(types.boolean, true),
    appSessionCount: types.optional(types.number, 0),
    lastSessionTimeStamp: types.optional(types.number, 0),
    lastPlayedVideoUrl: types.optional(types.string, ""),
    videoPlayedCount: types.optional(types.number, 0),
  })
  .volatile(() => ({
    isSplashVisible: true,
    showHowToPlayPokerModal: false,
    showVideoPlayer: false,
  }))
  .actions((self) => ({
    setShowInitialHowToPlayPoker: (value: boolean) => {
      if (self.showInitialHowToPlayPoker !== value) {
        self.showInitialHowToPlayPoker = value
      }
    },
    setShowHowToPlayPokerModal: (value: boolean) => {
      if (self.showHowToPlayPokerModal !== value) {
        self.showHowToPlayPokerModal = value
      }
    },
    updateAppSessionCount: () => {
      const date = Date.now()
      if (date - self.lastSessionTimeStamp > APP_SESSION_DURATION) {
        self.lastSessionTimeStamp = date
        self.appSessionCount += 1
      }
    },
    setSplashVisible: (value: boolean) => {
      if (self.isSplashVisible !== value) {
        self.isSplashVisible = value
      }
    },
    setShowVideoPlayer: (value: boolean, videoUrl: string) => {
      if (self.showVideoPlayer !== value) {
        self.showVideoPlayer = value
      }
      if (self.showVideoPlayer) {
        self.lastPlayedVideoUrl = videoUrl
      }
    },
    updateVideoPlayedCount: (reset = false) => {
      if (reset) {
        self.videoPlayedCount = 1
      } else {
        self.videoPlayedCount++
      }
    },
  }))
