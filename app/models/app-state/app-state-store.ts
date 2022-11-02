import { types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { Firestore } from '@services'

const APP_SESSION_DURATION = 10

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
    showHowToUnlockFtd: types.optional(types.boolean, true),
    isBottom: types.optional(types.boolean, false),
  })
  .volatile(() => ({
    isSplashVisible: true,
    showHowToPlayPokerModal: false,
    showVideoPlayer: false,
    achievedMilestone: null,
  }))
  .extend(withRootStore)
  .views((self) => ({
    get isM0M3User() {
      return self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.howToPlayPokerTileConfig?.appSessionCount || 3)
    }
  }))
  .actions((self) => ({

    setShowHowToPlayPokerModal: (value: boolean) => {
      if (self.showHowToPlayPokerModal !== value) {
        self.showHowToPlayPokerModal = value
      }
    },
    updateAppSessionCount: async () => {
      try {
        const date = Date.now()
        const firebaseAppSessionCount = await Firestore.getUserSessionCount()
        const timeLapsedSinceLastSession = date - self.lastSessionTimeStamp
        console.log(JSON.stringify({ firebaseAppSessionCount, APP_SESSION_DURATION, timeLapsedSinceLastSession, date, lastSessionTimeStamp: self.lastSessionTimeStamp }, null, 2))
        if (firebaseAppSessionCount > 0) {
          console.log('UPDATING SESSION COUNT FROM FIREBASE')
          self.appSessionCount = firebaseAppSessionCount
        }
        if (timeLapsedSinceLastSession > APP_SESSION_DURATION) {
          console.log('INCREMENTING SESSION COUNT')
          console.log('why not here 1')
          // self.lastSessionTimeStamp = date
          console.log('why not here 2')
          self.appSessionCount += 1
          console.log('why not here 3')
          await Firestore.updateUserSessionCount(self.appSessionCount)
        }
      } catch (e) {
        console.log(e)
      }
    },
    setAppSessionCount: (value: number) => {
      Firestore.updateUserSessionCount(value)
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

    toggleAppLanguage: () => {
      const newAppLanguage = self.appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH
      self.appLanguage = (newAppLanguage)
      trackCustomEventFirebase(TRACK_EVENTS.APP_LANGUAGE_CHANGED, self.rootStore?.AuthStore,
        {
          appLanguage: newAppLanguage,
          screenName: self.rootStore?.NavigationState.currentRouteName
        }
      )
    },

    toggleTabType: () => {
      self.isBottom = !self.isBottom
    },

    hideHowToUnlockFtdBonus: () => {
      self.showHowToUnlockFtd = false
    },

    setAchievedMilestone: (targetId, milestoneId) => {
      const target = self.rootStore.UserStore.personalisedTargets?.activeTargets?.find((target) => target.targetId === Number(targetId))
      if (target) {
        const achievedMilestone = target.milestones?.find((milestone) => milestone.milestoneId === Number(milestoneId))
        if (achievedMilestone) {
          self.achievedMilestone = { ...achievedMilestone, targetId, targetName: target.targetName }
        }
      }
    },

    clearAchievedMilestone: () => {
      self.achievedMilestone = null
    },

    clearAppData: () => {
      self.showHowToUnlockFtd = true
      self.achievedMilestone = null

    }

  }))
