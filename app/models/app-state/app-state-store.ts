import { flow, types } from 'mobx-state-tree'

import { DATE_FORMAT, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CleverTap, ErrorHandler, Firestore } from '@services'

import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { withRootStore } from '../extensions'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi'
}

const appStateActions = (self: any) => ({
  setUserFireStoreData: (data: any) => {
    self.userFirestoreData = data
  },

  fetchUserFireStoreData: () => {
    return Firestore.getUserData(self.setUserFireStoreData)
  },

  updateUserFireStoreData: flow(function* (data: any) {
    yield Firestore.updateUserData(data)
  }),

  incrementNotificationShow: () => {
    self.notificationShowAttempts = self.notificationShowAttempts + 1
  },

  resetNotificationValues: () => {
    // for app debug only
    self.lastNotificationShownTimestamp = ''
    self.notificationShowAttempts = 0
  },

  setLastNotificationShownTimestamp() {
    self.lastNotificationShownTimestamp = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
  },

  setFirstHandPlayed: () => {
    if (!self.firstHandPlayed) {
      self.firstHandPlayed = true
    }
  },

  updateLastSessionDate: (newDate: string) => {
    self.lastSessionDate = newDate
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
  setIsOFPCardTrackerTipVisible: (value: boolean) => {
    if (self.isOFPCardTrackerTipVisible !== value) {
      self.isOFPCardTrackerTipVisible = value
    }
  },
  updateAppSessionCount: flow(function* () {
    const date = Date.now()
    try {
      if (self.userFirestoreData?.appSessionCount) {
        self.appSessionCount = self.userFirestoreData.appSessionCount
        CleverTap.profileSet({ sessionCount: self.userFirestoreData.appSessionCount })
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateAppSessionCount - error: ${error}`)
    }
    const timeLapsedSinceLastSession = date - self.lastSessionTimeStamp
    if (timeLapsedSinceLastSession > APP_SESSION_DURATION) {
      self.lastSessionTimeStamp = date
      self.appSessionCount += 1
      yield self.updateUserFireStoreData({ appSessionCount: self.appSessionCount })
      CleverTap.profileSet({ sessionCount: self.appSessionCount })
    }
    ErrorHandler.addBreadcrumb(`AppStateStore::updateAppSessionCount - appSessionCount: ${self.appSessionCount}`)
  }),

  setAppSessionCount: flow(function* (value: number) {
    try {
      if (self.appSessionCount !== value) {
        self.appSessionCount = value
      }
      yield self.updateUserFireStoreData({ appSessionCount: value })
      CleverTap.profileSet({ sessionCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setAppSessionCount - error: ${error}`)
    }
  }),

  updateAoFBuyInCount: flow(function* () {
    try {
      if (self.userFirestoreData?.aofBuyInCount > 0) {
        self.aofBuyInCount = self.userFirestoreData.aofBuyInCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateAoFBuyInCount - error: ${error}`)
    }
    self.aofBuyInCount += 1
    yield self.updateUserFireStoreData({ aofBuyInCount: self.aofBuyInCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateAoFBuyInCount - aofBuyInCount: ${self.aofBuyInCount}`)
  }),

  setAoFBuyInCount: flow(function* (value: number) {
    try {
      if (self.aofBuyInCount !== value) {
        self.aofBuyInCount = value
      }
      yield self.updateUserFireStoreData({ aofBuyInCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setAoFBuyInCount - error: ${error}`)
    }
  }),

  updateChipsOffloadInfoPopUpCount: flow(function* () {
    try {
      if (self.userFirestoreData?.chipsOffloadInfoPopUpCount > 0) {
        self.chipsOffloadInfoPopUpCount = self.userFirestoreData.chipsOffloadInfoPopUpCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateChipsOffloadInfoPopUpCount - error: ${error}`)
    }
    self.chipsOffloadInfoPopUpCount += 1
    yield self.updateUserFireStoreData({ chipsOffloadInfoPopUpCount: self.chipsOffloadInfoPopUpCount })
    ErrorHandler.addBreadcrumb(
      `AppStateStore::updateChipsOffloadInfoPopUpCount - chipsOffloadInfoPopUpCount: ${self.chipsOffloadInfoPopUpCount}`
    )
  }),

  setChipsOffloadInfoPopUpCount: flow(function* (value: number) {
    try {
      if (self.chipsOffloadInfoPopUpCount !== value) {
        self.chipsOffloadInfoPopUpCount = value
      }
      yield self.updateUserFireStoreData({ chipsOffloadInfoPopUpCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setChipsOffloadInfoPopUpCount - error: ${error}`)
    }
  }),

  updateOFCTipEnterFantasyCount: flow(function* () {
    try {
      if (self.userFirestoreData?.ofcTipEnterFantasyCount > 0) {
        self.ofcTipEnterFantasyCount = self.userFirestoreData.ofcTipEnterFantasyCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipEnterFantasyCount - error: ${error}`)
    }
    self.ofcTipEnterFantasyCount = (self.ofcTipEnterFantasyCount || 0) + 1
    yield self.updateUserFireStoreData({ ofcTipEnterFantasyCount: self.ofcTipEnterFantasyCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipEnterFantasyCount - ofcTipEnterFantasyCount: ${self.ofcTipEnterFantasyCount}`)
  }),

  setOFCTipEnterFantasyCount: flow(function* (value: number) {
    try {
      if (self.ofcTipEnterFantasyCount !== value) {
        self.ofcTipEnterFantasyCount = value
      }
      yield self.updateUserFireStoreData({ ofcTipEnterFantasyCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipEnterFantasyCount - error: ${error}`)
    }
  }),

  updateOFCTipReFantasyCount: flow(function* () {
    try {
      if (self.userFirestoreData?.ofcTipReFantasyCount > 0) {
        self.ofcTipReFantasyCount = self.userFirestoreData.ofcTipReFantasyCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipEnterFantasyCount - error: ${error}`)
    }
    self.ofcTipReFantasyCount = (self.ofcTipReFantasyCount || 0) + 1
    yield self.updateUserFireStoreData({ ofcTipReFantasyCount: self.ofcTipReFantasyCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipReFantasyCount - ofcTipReFantasyCount: ${self.ofcTipReFantasyCount}`)
  }),

  setOFCTipReFantasyCount: flow(function* (value: number) {
    try {
      if (self.ofcTipReFantasyCount !== value) {
        self.ofcTipReFantasyCount = value
      }
      yield self.updateUserFireStoreData({ ofcTipReFantasyCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipReFantasyCount - error: ${error}`)
    }
  }),

  updateOFCTipGameTypeCount: flow(function* () {
    try {
      if (self.userFirestoreData?.ofcTipGameTypeCount > 0) {
        self.ofcTipGameTypeCount = self.userFirestoreData.ofcTipGameTypeCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipGameTypeCount - error: ${error}`)
    }
    self.ofcTipGameTypeCount = (self.ofcTipGameTypeCount || 0) + 1
    yield self.updateUserFireStoreData({ ofcTipGameTypeCount: self.ofcTipGameTypeCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipGameTypeCount - ofcTipGameTypeCount: ${self.ofcTipGameTypeCount}`)
  }),

  setOFCTipGameTypeCount: flow(function* (value: number) {
    try {
      if (self.ofcTipGameTypeCount !== value) {
        self.ofcTipGameTypeCount = value
      }
      yield self.updateUserFireStoreData({ ofcTipGameTypeCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipGameTypeCount - error: ${error}`)
    }
  }),

  updateChipsOffloadInfoTooltipCount: flow(function* () {
    try {
      if (self.userFirestoreData?.chipsOffloadInfoTooltipCount > 0) {
        self.chipsOffloadInfoTooltipCount = self.userFirestoreData.chipsOffloadInfoTooltipCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateChipsOffloadInfoTooltipCount - error: ${error}`)
    }
    self.chipsOffloadInfoTooltipCount += 1
    yield self.updateUserFireStoreData({ chipsOffloadInfoTooltipCount: self.chipsOffloadInfoTooltipCount })
    ErrorHandler.addBreadcrumb(
      `AppStateStore::updateChipsOffloadInfoTooltipCount - chipsOffloadInfoTooltipCount: ${self.chipsOffloadInfoTooltipCount}`
    )
  }),

  setChipsOffloadInfoTooltipCount: flow(function* (value: number) {
    try {
      if (self.chipsOffloadInfoTooltipCount !== value) {
        self.chipsOffloadInfoTooltipCount = value
      }
      yield self.updateUserFireStoreData({ chipsOffloadInfoTooltipCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setChipsOffloadInfoTooltipCount - error: ${error}`)
    }
  }),

  updateOFCTipAutomaticPlacementCount: flow(function* () {
    try {
      if (self.userFirestoreData?.ofcTipAutomaticPlacementCount > 0) {
        self.ofcTipAutomaticPlacementCount = self.userFirestoreData.ofcTipAutomaticPlacementCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipAutomaticPlacementCount - error: ${error}`)
    }
    self.ofcTipAutomaticPlacementCount = (self.ofcTipAutomaticPlacementCount || 0) + 1
    yield self.updateUserFireStoreData({ ofcTipAutomaticPlacementCount: self.ofcTipAutomaticPlacementCount })
    ErrorHandler.addBreadcrumb(
      `AppStateStore::updateOFCTipAutomaticPlacementCount - ofcTipAutomaticPlacementCount: ${self.ofcTipAutomaticPlacementCount}`
    )
  }),

  setOFCTipAutomaticPlacementCount: flow(function* (value: number) {
    try {
      if (self.ofcTipAutomaticPlacementCount !== value) {
        self.ofcTipAutomaticPlacementCount = value
      }
      yield self.updateUserFireStoreData({ ofcTipAutomaticPlacementCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipAutomaticPlacementCount - error: ${error}`)
    }
  }),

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

  showFloatingVideoPlayer: (isVisible: boolean, videoUrl = '', videoWidth = 200, videoHeight = 300) => {
    self.floatingVideoPlayerDetails = {
      isVisible,
      videoUrl,
      videoWidth,
      videoHeight
    }
  },

  setAppLanguage: (value: AppLanguage) => {
    if (value !== self.appLanguage) {
      self.appLanguage = value
      trackEventCleverTap(TRACK_EVENTS.APP_LANGUAGE_CHANGED, self.rootStore?.AuthStore, {
        appLanguage: value,
        screenName: self.rootStore?.NavigationState.currentRouteName
      })
    }
  },

  toggleAppLanguage: () => {
    self.setAppLanguage(self.appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH)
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

  setAchievedMilestone: (targetId: number, milestoneId: number) => {
    const target = self.rootStore.UserStore.personalisedTargets?.activeTargets?.find(
      (target: { targetId: number }) => target.targetId === Number(targetId)
    )
    if (target) {
      const achievedMilestone = target.milestones?.find(
        (milestone: { milestoneId: number }) => milestone.milestoneId === Number(milestoneId)
      )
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

  updateEquityOutsTooltipCount: () => {
    self.equityOutsTooltipCount = (self.equityOutsTooltipCount || 0) + 1
  },

  resetEquityOutsTooltipCount: () => {
    if (self.equityOutsTooltipCount !== 0) {
      self.equityOutsTooltipCount = 0
    }
  },

  setTutorialCompleted: (status: boolean) => {
    self.tutorialCompleted = status
  },

  setAppLaunchChecksComplete: (value: boolean) => {
    if (self.appLaunchChecksComplete !== value) {
      self.appLaunchChecksComplete = value
    }
  },

  clearAchievedMilestone: () => {
    self.achievedMilestone = null
  },

  setHomeScreenNpsVideoSliderPlaying: (value: boolean) => {
    self.homeScreenNpsVideoSliderPlaying = value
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

  setOutageDismissedScreens: (screens: string[]) => {
    self.outageDismissedScreens = screens
  },

  setCompletedTxnNudgeModalData: (value: boolean) => {
    if (self.completedTxnNudgeModalData !== value) {
      self.completedTxnNudgeModalData = value
    }
  },

  setWinnerModalSeenCount: (value: number) => {
    self.winnerModalSeenCount = value
  },

  setWinnerModalSeenDate: (value: string) => {
    self.winnerModalSeenDate = value
  },

  clearLeaderboardWinnings: flow(function* () {
    try {
      yield self.updateUserFireStoreData({ user_lb_winnings_v2: [] })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::clearLeaderboardWinnings - error: ${error}`)
    }
  })
})

const appStateViews = (self: any) => ({
  get isAppLanguageEnglish() {
    return self.appLanguage === AppLanguage.ENGLISH
  },

  get isM0M3User() {
    return self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)
  },
  get userSessionType() {
    if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)) {
      return self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.key
    }
    return DEFAULT_SEGMENT_KEY
  },

  get showChipsOffloadInfoPopUp() {
    return self.chipsOffloadInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoPopUpCount || 3)
  },

  get showChipsOffloadInfoTooltip() {
    return self.chipsOffloadInfoTooltipCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoTooltipCount || 3)
  },

  get isLastNotificationShownToday() {
    const today = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
    return self.lastNotificationShownTimestamp === today
  },

  get showOFCTipEnterFantasy() {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipEnterFantasyCount || 0) < (ofcTipConfig?.ofcTipEnterFantasyMaxCount || 2)
  },

  get showOFCTipReFantasy() {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipReFantasyCount || 0) < (ofcTipConfig?.ofcTipReFantasyMaxCount || 2)
  },

  get showOFCTipGameType() {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipGameTypeCount || 0) < (ofcTipConfig?.ofcTipGameTypeMaxCount || 2)
  },

  get showOFCTipAutomaticPlacement() {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipAutomaticPlacementCount || 0) < (ofcTipConfig?.ofcTipAutomaticPlacementMaxCount || 2)
  },

  get leaderboardWinnings() {
    return self.rootStore.AppStateStore.userFirestoreData?.user_lb_winnings_v2
  }
})

export const AppStateModel = types
  .model('AppStateModel')
  .extend(withRootStore)
  .views(appStateViews)
  .actions(appStateActions)
  .props({
    appSessionCount: types.optional(types.number, 0),
    lastSessionTimeStamp: types.optional(types.number, 0),
    lastPlayedVideoUrl: types.optional(types.string, ''),
    videoPlayedCount: types.optional(types.number, 0),
    appLanguage: types.optional(types.enumeration<AppLanguage>(Object.values(AppLanguage)), AppLanguage.ENGLISH),
    showHowToUnlockFtd: types.optional(types.boolean, true),
    muteTutorialAudio: types.optional(types.boolean, false),
    isProPlayer: types.optional(types.boolean, false),
    equityOutsTooltipCount: types.optional(types.number, 0),
    aofBuyInCount: types.optional(types.number, 0),
    aofStackInfoPopUpCount: types.optional(types.number, 0),
    // ofc tips count
    ofcTipGameTypeCount: types.optional(types.number, 0),
    ofcTipEnterFantasyCount: types.optional(types.number, 0),
    ofcTipReFantasyCount: types.optional(types.number, 0),
    ofcTipAutomaticPlacementCount: types.optional(types.number, 0),
    // states used for hand replayer
    firstHandPlayed: types.optional(types.boolean, false),
    animatedHandHistoryIconShown: types.optional(types.boolean, false),
    lastSessionDate: types.optional(types.string, ''),
    isHowItWorksCardSeen: types.optional(types.boolean, false),
    chipsOffloadInfoPopUpCount: types.optional(types.number, 0),
    chipsOffloadInfoTooltipCount: types.optional(types.number, 0),
    lastNotificationShownTimestamp: types.optional(types.string, ''),
    notificationShowAttempts: types.optional(types.number, 0),
    isBadBeatsUnlocked: types.optional(types.boolean, false),
    badBeatPageVisitCount: types.optional(types.number, 0),
    isOFPCardTrackerTipVisible: types.optional(types.boolean, true),
    userFirestoreData: types.frozen<any>(null),

    // States for Tournament Winners Modal
    winnerModalSeenDate: types.optional(types.string, ''),
    winnerModalSeenCount: types.optional(types.number, 0)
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
    nudgeModalData: [],
    outageDismissedScreens: [],
    completedTxnNudgeModalData: {}
  }))
