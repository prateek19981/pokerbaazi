import { types } from 'mobx-state-tree'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export const AppStateModel = types
  .model('AppStateModel', {
    appSessionCount: types.optional(types.number, 1000),
    lastSessionTimeStamp: types.optional(types.number, 0),
    lastPlayedVideoUrl: types.optional(types.string, ""),
    videoPlayedCount: types.optional(types.number, 0),
    appLanguage: types.optional(types.enumeration<AppLanguage>(Object.values(AppLanguage)), AppLanguage.ENGLISH),
  })
  .volatile(() => ({
    isSplashVisible: true,
    showHowToPlayPokerModal: false,
    showVideoPlayer: false,
  }))
  .actions((self) => ({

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
    setAppSessionCount: (value: number) => {
      if (self.appSessionCount !== value) {
        self.appSessionCount = value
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
    setAppLanguage: (value: AppLanguage) => {
      self.appLanguage = value
    }
  }))
