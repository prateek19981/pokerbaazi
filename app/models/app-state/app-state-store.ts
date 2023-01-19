import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { Firestore, Logger, Sentry } from '@services'
import { DEFAULT_SEGMENT_KEY } from '../app-config'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export const AppStateModel = types
  .model('AppStateModel', {
    appSessionCount: types.optional(types.number, 0),
    isTutorialClosed: types.optional(types.boolean, false),
    lastSessionTimeStamp: types.optional(types.number, 0),
    lastPlayedVideoUrl: types.optional(types.string, ""),
    videoPlayedCount: types.optional(types.number, 0),
    appLanguage: types.optional(types.enumeration<AppLanguage>(Object.values(AppLanguage)), AppLanguage.ENGLISH),
    showHowToUnlockFtd: types.optional(types.boolean, true),
    isBottom: types.optional(types.boolean, false),
    tableAnimations: types.optional(types.boolean, true),
    tutorialInHindi: types.optional(types.boolean, false),
    muteTutorialAudio: types.optional(types.boolean, false),
    isProPlayer: types.optional(types.boolean, false),
  })
  .volatile(() => ({
    isSplashVisible: true,
    showHowToPlayPokerModal: false,
    showVideoPlayer: false,
    showFloatingVideoPlayer: false,
    floatingVideoPlayerUrl: "",
    achievedMilestone: null,
    isDrawerOpen: false,
    isStartTutorialVisible: false,
  }))
  .extend(withRootStore)
  .views((self) => ({
    get isM0M3User() {
      return self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)
    },
    get userSessionType() {
      if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)) {
        return self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.key
      }
      return DEFAULT_SEGMENT_KEY
    }
  }))
  .actions((self) => ({

    setShowHowToPlayPokerModal: (value: boolean) => {
      if (self.showHowToPlayPokerModal !== value) {
        self.showHowToPlayPokerModal = value
      }
    },
    updateAppSessionCount: flow(function* () {
      const date = Date.now()
      try {
        const firebaseUserData = yield Firestore.getUserData()
        if (firebaseUserData?.appSessionCount > 0) {
          self.appSessionCount = firebaseUserData.appSessionCount
        }
      } catch (e) {
        Sentry.log(`updateAppSessionCount ERROR ${e}`)
      }
      const timeLapsedSinceLastSession = date - self.lastSessionTimeStamp
      if (timeLapsedSinceLastSession > APP_SESSION_DURATION) {
        self.lastSessionTimeStamp = date
        self.appSessionCount += 1
        yield Firestore.updateUserData({ appSessionCount: self.appSessionCount })
      }
      Logger.info('updateAppSessionCount', JSON.stringify({
        appSessionCount: self.appSessionCount
      }, null, 2))
    }),

    setAppSessionCount: flow(function* (value: number) {
      try {
        if (self.appSessionCount !== value) {
          self.appSessionCount = value
        }
        yield Firestore.updateUserData({ appSessionCount: value })
      } catch (e) {
        console.log(e)
      }
      console.log('setAppSessionCount', JSON.stringify({
        appSessionCount: self.appSessionCount
      }, null, 2))
    }),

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

    setShowFloatingVideoPlayer: (value: boolean, videoUrl: string) => {
      if (self.showFloatingVideoPlayer !== value) {
        self.showFloatingVideoPlayer = value
      }
      if (self.showFloatingVideoPlayer) {
        self.floatingVideoPlayerUrl = videoUrl
      } else {
        self.floatingVideoPlayerUrl = ""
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

    toggleTableAnimations: () => {
      self.tableAnimations = !self.tableAnimations
    },

    toggleAppDrawer: () => {
      self.isDrawerOpen = !self.isDrawerOpen
    },

    closeAppDrawer: () => {
      self.isDrawerOpen = false
    },

    openAppDrawer: () => {
      self.isDrawerOpen = true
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

    setStartTutorialVisible: (status: boolean) => {
      self.isStartTutorialVisible = status
    },

    setTutorialInHindi: (status: boolean) => {
      self.tutorialInHindi = status
    },

    setMuteTutorialAudio: (status: boolean) => {
      self.muteTutorialAudio = status
    },

    setProPlayerStatus: (status: boolean) => {
      self.isProPlayer = status
    },

    setTutorialClosed: (status: boolean) => {
      self.isTutorialClosed = status
      self.isStartTutorialVisible = false
    },

    clearAchievedMilestone: () => {
      self.achievedMilestone = null
    },

    clearAppData: () => {
      self.showHowToUnlockFtd = true
      self.achievedMilestone = null
      self.isTutorialClosed = false
    }

  }))
