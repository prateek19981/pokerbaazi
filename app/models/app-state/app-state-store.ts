import { types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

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
    },
    get userSessionType() {
      if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)) {
        return self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.key
      } else if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.beginnerUserSession?.count || 17)) {
        return self.rootStore?.AppStaticConfigStore?.sessionConfig?.beginnerUserSession?.key
      }
      return ""
    }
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
