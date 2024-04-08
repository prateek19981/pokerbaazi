import { flow, types } from 'mobx-state-tree'

import { DATE_FORMAT, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ErrorHandler, Firestore, Logger } from '@services'

import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { withRootStore } from '../extensions'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export const AppStateModel = types
  .model('AppStateModel', {
    appSessionCount: types.optional(types.number, 0),
    lastSessionTimeStamp: types.optional(types.number, 0),
    lastPlayedVideoUrl: types.optional(types.string, ''),
    videoPlayedCount: types.optional(types.number, 0),
    appLanguage: types.optional(types.enumeration<AppLanguage>(Object.values(AppLanguage)), AppLanguage.ENGLISH),
    showHowToUnlockFtd: types.optional(types.boolean, true),
    muteTutorialAudio: types.optional(types.boolean, false),
    isProPlayer: types.optional(types.boolean, false),
    aofBuyInCount: types.optional(types.number, 0),
    aofStackInfoPopUpCount: types.optional(types.number, 0),
    // states used for hand replayer
    firstHandPlayed: types.optional(types.boolean, false),
    animatedHandHistoryIconShown: types.optional(types.boolean, false),
    lastSessionDate: types.optional(types.string, ''),
    isHowItWorksCardSeen: types.optional(types.boolean, false),
    isUserEligibleForMissions: types.optional(types.boolean, true),
    superHoldemStackInfoPopUpCount: types.optional(types.number, 0),
    lastNotificationShownTimestamp: types.optional(types.string, ''),
    notificationShowAttempts: types.optional(types.number, 0),
    isBadBeatsUnlocked: types.optional(types.boolean, false),
    badBeatPageVisitCount: types.optional(types.number, 0),
    flopFlip: types.optional(types.number, 148),
    flopDelay: types.optional(types.number, 100),
    flopSpread: types.optional(types.number, 650),
    turnFlip: types.optional(types.number, 148),
  })
  .volatile(() => ({
    isGameAuthNetworkError: false,
    isSplashVisible: true,
    showHowToPlayPokerModal: false,
    showPendingTransactionModal: false,
    showVideoPlayer: false,
    floatingVideoPlayerDetails: {
      isVisible: false,
      videoUrl: '',
      videoWidth: 200,
      videoHeight: 300
    },
    achievedMilestone: null,
    isDrawerOpen: false,
    tutorialCompleted: false,
    showNpsShortVideo: false,
    showAllGamesModal: false,
    appLaunchChecksComplete: false,
    homeScreenNpsVideoSliderPlaying: false,
    homeScreenNpsVideoSliderLayout: {},
    homeScreenFocused: false,
    currentlyActiveListenerTutorial: '',
    tutorialMiniJourneyEvent: '',
    nudgeModalData: {},
    outageDismissedScreens: [],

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
    },

    get showAofInfoStackPopUp() {
      return self.aofStackInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.allinOrFoldGameConfig?.maxInfoPopUpCount || 3) && self.aofBuyInCount > self.aofStackInfoPopUpCount
    },

    get showSuperHoldemInfoStackPopUp() {
      return self.superHoldemStackInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.superHoldemGameConfig?.maxInfoPopUpCount || 3)
    },

    get isLastNotificationShownToday() {
      const today = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
      return self.lastNotificationShownTimestamp === today
    }
  }))
  .actions((self) => ({
    setOutageDismissedScreens: (screens) => {
      self.outageDismissedScreens = screens
    },
    setFlopFlip: (value: number) => {
      self.flopFlip = value
    },

    setFlopDelay: (value: number) => {
      self.flopDelay = value
    },

    setFlopSpread: (value: number) => {
      self.flopSpread = value
    },

    setTurnFlip: (value: number) => {
      self.turnFlip = value
    },

    setGameAuthNetworkError: (value) => {
      self.isGameAuthNetworkError = value
    },

    isNotificationRequestLessThanMaxAttempts: (maxAttempts: number) => {
      return self.notificationShowAttempts < maxAttempts
    },

    incrementNotificationShow: () => {
      self.notificationShowAttempts = self.notificationShowAttempts + 1
    },

    resetNotificationValues: () => {
      // for app debug only
      self.lastNotificationShownTimestamp = ''
      self.notificationShowAttempts = 0
    },

    setLastNotificationShownTimestamp() {
      const today = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
      self.lastNotificationShownTimestamp = today
    },

    setFirstHandPlayed: () => {
      if (!self.firstHandPlayed) {
        self.firstHandPlayed = true
      }
    },

    setAnimatedHandHistoryIconShown: () => {
      if (!self.animatedHandHistoryIconShown) {
        self.animatedHandHistoryIconShown = true
      }
    },

    updateLastSessionDate: (newDate) => {
      self.lastSessionDate = newDate
    },

    setHowItWorksCardSeen: (value: boolean) => {
      self.isHowItWorksCardSeen = value
    },

    setShowHowToPlayPokerModal: (value: boolean) => {
      if (self.showHowToPlayPokerModal !== value) {
        self.showHowToPlayPokerModal = value
      }
    },
    setShowPendingTransactionModal: (value: boolean) => {
      if (self.showPendingTransactionModal !== value) {
        self.showPendingTransactionModal = value
      }
    },
    setIsBadBeatsUnlocked: (value: boolean) => {
      if (self.isBadBeatsUnlocked !== value) {
        self.isBadBeatsUnlocked = value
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
        ErrorHandler.log(`updateAppSessionCount ERROR ${e}`)
      }
      const timeLapsedSinceLastSession = date - self.lastSessionTimeStamp
      if (timeLapsedSinceLastSession > APP_SESSION_DURATION) {
        self.lastSessionTimeStamp = date
        self.appSessionCount += 1
        yield Firestore.updateUserData({ appSessionCount: self.appSessionCount })
      }
      Logger.info('updateAppSessionCount', JSON.stringify({ appSessionCount: self.appSessionCount }, null, 2))
    }),

    setAppSessionCount: flow(function* (value: number) {
      try {
        if (self.appSessionCount !== value) {
          self.appSessionCount = value
        }
        yield Firestore.updateUserData({ appSessionCount: value })
      } catch (e) {
        ErrorHandler.log(e)
      }
    }),

    updateAoFBuyInCount: flow(function* () {
      try {
        const firebaseUserData = yield Firestore.getUserData()
        if (firebaseUserData?.aofBuyInCount > 0) {
          self.aofBuyInCount = firebaseUserData.aofBuyInCount
        }
      } catch (e) {
        ErrorHandler.log(`updateAoFBuyInCount ERROR ${e}`)
      }
      self.aofBuyInCount += 1
      yield Firestore.updateUserData({ aofBuyInCount: self.aofBuyInCount })
      Logger.info('updateAoFBuyInCount', JSON.stringify({ aofBuyInCount: self.aofBuyInCount }, null, 2))
    }),

    setAoFBuyInCount: flow(function* (value: number) {
      try {
        if (self.aofBuyInCount !== value) {
          self.aofBuyInCount = value
        }
        yield Firestore.updateUserData({ aofBuyInCount: value })
      } catch (e) {
        ErrorHandler.log(e)
      }
    }),

    updateAoFStackInfoPopUpCount: flow(function* () {
      try {
        const firebaseUserData = yield Firestore.getUserData()
        if (firebaseUserData?.aofStackInfoPopUpCount > 0) {
          self.aofStackInfoPopUpCount = firebaseUserData.aofStackInfoPopUpCount
        }
      } catch (e) {
        ErrorHandler.log(`updateAoFStackInfoPopUpCount ERROR ${e}`)
      }
      self.aofStackInfoPopUpCount += 1
      yield Firestore.updateUserData({ aofStackInfoPopUpCount: self.aofStackInfoPopUpCount })
      Logger.info('updateAoFStackInfoPopUpCount', JSON.stringify({ aofStackInfoPopUpCount: self.aofStackInfoPopUpCount }))
    }),

    setAoFStackInfoPopUpCount: flow(function* (value: number) {
      try {
        if (self.aofStackInfoPopUpCount !== value) {
          self.aofStackInfoPopUpCount = value
        }
        yield Firestore.updateUserData({ aofStackInfoPopUpCount: value })
      } catch (e) {
        ErrorHandler.log(e)
      }
    }),

    updateSuperHoldemStackInfoPopUpCount: flow(function* () {
      try {
        const firebaseUserData = yield Firestore.getUserData()
        if (firebaseUserData?.superHoldemStackInfoPopUpCount > 0) {
          self.superHoldemStackInfoPopUpCount = firebaseUserData.superHoldemStackInfoPopUpCount
        }
      } catch (e) {
        ErrorHandler.log(`updateSuperHoldemStackInfoPopUpCount ERROR ${e}`)
      }
      self.superHoldemStackInfoPopUpCount += 1
      yield Firestore.updateUserData({ superHoldemStackInfoPopUpCount: self.superHoldemStackInfoPopUpCount })
      Logger.info('updateSuperHoldemStackInfoPopUpCount', JSON.stringify({ superHoldemStackInfoPopUpCount: self.superHoldemStackInfoPopUpCount }))
    }),

    setSuperHoldemStackInfoPopUpCount: flow(function* (value: number) {
      try {
        if (self.superHoldemStackInfoPopUpCount !== value) {
          self.superHoldemStackInfoPopUpCount = value
        }
        yield Firestore.updateUserData({ superHoldemStackInfoPopUpCount: value })
      } catch (e) {
        ErrorHandler.log(e)
      }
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

    showFloatingVideoPlayer: (isVisible, videoUrl = '', videoWidth = 200, videoHeight = 300) => {
      self.floatingVideoPlayerDetails = {
        isVisible, videoUrl, videoWidth, videoHeight
      }
    },

    setAppLanguage: (value: AppLanguage) => {
      if (value !== self.appLanguage) {
        self.appLanguage = value
        trackEventCleverTap(TRACK_EVENTS.APP_LANGUAGE_CHANGED, self.rootStore?.AuthStore,
          {
            appLanguage: value,
            screenName: self.rootStore?.NavigationState.currentRouteName
          }
        )
      }
    },

    toggleAppLanguage: () => {
      self.setAppLanguage(self.appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH)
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

    setMuteTutorialAudio: (status: boolean) => {
      self.muteTutorialAudio = status
    },

    setProPlayerStatus: (status: boolean) => {
      self.isProPlayer = status
    },

    setTutorialCompleted: (status: boolean) => {
      self.tutorialCompleted = status
    },

    setShowNpsShortVideo: (status: boolean) => {
      self.showNpsShortVideo = status
    },

    setAppLaunchChecksComplete: (value: boolean) => {
      if (self.appLaunchChecksComplete !== value) {
        self.appLaunchChecksComplete = value
      }
    },

    clearAchievedMilestone: () => {
      self.achievedMilestone = null
    },

    clearAppData: () => {
      self.showHowToUnlockFtd = true
      self.achievedMilestone = null
      self.tutorialCompleted = false
    },

    setHomeScreenNpsVideoSliderPlaying: (value: boolean) => {
      self.homeScreenNpsVideoSliderPlaying = value
    },
    setHomeScreenNpsVideoSliderLayout: (layout: any) => {
      self.homeScreenNpsVideoSliderLayout = layout
    },
    setHomeScreenFocused: (value: any) => {
      self.homeScreenFocused = value
    },
    setCurrentlyActiveListenerTutorial: (value: string) => {
      self.currentlyActiveListenerTutorial = value
    },

    setTutorialMiniJourneyEvent: (value: string) => {
      self.tutorialMiniJourneyEvent = value
    },

    setUserEligibilityForMissions (value: boolean) {
      self.isUserEligibleForMissions = value
    },

    incrementBadBeatPageVisitCount: () => {
      self.badBeatPageVisitCount += 1
    },

    setBadBeatPageVisitCount: (value: number) => {
      self.badBeatPageVisitCount = value
    },

    setShowAllGamesModal: (value: boolean) => {
      if (self.showAllGamesModal !== value) {
        self.showAllGamesModal = value
      }
    },
    setNudgeModalData: (value: any) => {
      if (self.nudgeModalData !== value) {
        self.nudgeModalData = value
      }
    },
  }))
