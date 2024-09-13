import { flow, ModelProperties, ModelActions, types } from 'mobx-state-tree'

import { DATE_FORMAT, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CleverTap, ErrorHandler, Firestore, FirestoreUserDataType } from '@services'

import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { RootViewsType, withRootStore } from '../extensions'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi'
}

type AppStatePropsType = ModelProperties & {

  // Props
  appSessionCount: number
  lastSessionTimeStamp: number
  lastPlayedVideoUrl: string
  videoPlayedCount: number
  appLanguage: AppLanguage
  showHowToUnlockFtd: boolean
  muteTutorialAudio: boolean
  isProPlayer: boolean
  equityOutsTooltipCount: number
  aofBuyInCount: number
  aofStackInfoPopUpCount: number
  ofcTipGameTypeCount: number
  ofcTipEnterFantasyCount: number
  ofcTipReFantasyCount: number
  ofcTipAutomaticPlacementCount: number
  firstHandPlayed: boolean
  animatedHandHistoryIconShown: boolean
  lastSessionDate: string
  isHowItWorksCardSeen: boolean
  chipsOffloadInfoPopUpCount: number
  chipsOffloadInfoTooltipCount: number
  lastNotificationShownTimestamp: string
  notificationShowAttempts: number
  isBadBeatsUnlocked: boolean
  badBeatPageVisitCount: number
  isOFPCardTrackerTipVisible: boolean
  userFirestoreData: FirestoreUserDataType | null
  winnerModalSeenDate: string
  winnerModalSeenCount: number
}

type AppStateVolatileType = {

  // Volatile
  isGameAuthNetworkError: boolean
  isSplashVisible: boolean
  showHowToPlayPokerModal: boolean
  showPendingTransactionModal: boolean
  showVideoPlayer: boolean
  floatingVideoPlayerDetails: {
    isVisible: boolean
    videoUrl: string
    videoWidth: number
    videoHeight: number
  }
  achievedMilestone: ObjectType | null
  isDrawerOpen: boolean
  tutorialCompleted: boolean
  showNpsShortVideo: boolean
  showAllGamesModal: boolean
  appLaunchChecksComplete: boolean
  homeScreenNpsVideoSliderPlaying: boolean
  homeScreenNpsVideoSliderLayout: ObjectType | null
  homeScreenFocused: boolean
  currentlyActiveListenerTutorial: string
  tutorialMiniJourneyEvent: string
  nudgeModalData: ObjectType | null
  outageDismissedScreens: string[]
  completedTxnNudgeModalData: ObjectType[]
}

type AppStateViewsType = {
  // Getters
  isAppLanguageEnglish: boolean
  isM0M3User: boolean
  userSessionType: string | undefined
  showChipsOffloadInfoPopUp: boolean
  showChipsOffloadInfoTooltip: boolean
  isLastNotificationShownToday: boolean
  showOFCTipEnterFantasy: boolean
  showOFCTipReFantasy: boolean
  showOFCTipGameType: boolean
  showOFCTipAutomaticPlacement: boolean
  leaderboardWinnings: ObjectType[]
}

type AppStateActionsType = ModelActions & {
  // Actions
  setUserFireStoreData: (data: FirestoreUserDataType) => void
  fetchUserFireStoreData: () => void
  updateUserFireStoreData: (data: FirestoreUserDataType) => Promise<void>
  incrementNotificationShow: () => void
  resetNotificationValues: () => void
  setLastNotificationShownTimestamp: () => void
  setFirstHandPlayed: () => void
  updateLastSessionDate: (newDate: string) => void
  setShowPendingTransactionModal: (value: boolean) => void
  setIsBadBeatsUnlocked: (value: boolean) => void
  setIsOFPCardTrackerTipVisible: (value: boolean) => void
  updateAppSessionCount: () => void
  setAppSessionCount: (value: number, force?: boolean) => void
  updateAoFBuyInCount: () => void
  setAoFBuyInCount: (value: number) => void
  updateChipsOffloadInfoPopUpCount: () => void
  setChipsOffloadInfoPopUpCount: (value: number) => void
  updateOFCTipEnterFantasyCount: () => void
  setOFCTipEnterFantasyCount: (value: number) => void
  updateOFCTipReFantasyCount: () => void
  setOFCTipReFantasyCount: (value: number) => void
  updateOFCTipGameTypeCount: () => void
  setOFCTipGameTypeCount: (value: number) => void
  updateChipsOffloadInfoTooltipCount: () => void
  setChipsOffloadInfoTooltipCount: (value: number) => void
  updateOFCTipAutomaticPlacementCount: () => void
  setOFCTipAutomaticPlacementCount: (value: number) => void
  setShowVideoPlayer: (value: boolean, videoUrl: string) => void
  updateVideoPlayedCount: (reset: boolean) => void
  showFloatingVideoPlayer: (isVisible: boolean, videoUrl: string, videoWidth: number, videoHeight: number) => void
  setAppLanguage: (value: AppLanguage) => void
  toggleAppLanguage: () => void
  closeAppDrawer: () => void
  openAppDrawer: () => void
  hideHowToUnlockFtdBonus: () => void
  setAchievedMilestone: (targetId: number, milestoneId: number) => void
  setMuteTutorialAudio: (status: boolean) => void
  setProPlayerStatus: (status: boolean) => void
  updateEquityOutsTooltipCount: () => void
  resetEquityOutsTooltipCount: () => void
  setTutorialCompleted: (status: boolean) => void
  setAppLaunchChecksComplete: (value: boolean) => void
  clearAchievedMilestone: () => void
  setHomeScreenNpsVideoSliderPlaying: (value: boolean) => void
  setHomeScreenFocused: (value: boolean) => void
  setCurrentlyActiveListenerTutorial: (value: string) => void
  setTutorialMiniJourneyEvent: (value: string) => void
  incrementBadBeatPageVisitCount: () => void
  setBadBeatPageVisitCount: (value: number) => void
  setShowAllGamesModal: (value: boolean) => void
  setNudgeModalData: (value: ObjectType) => void
  setOutageDismissedScreens: (screens: string[]) => void
  setCompletedTxnNudgeModalData: (value: ObjectType[]) => void
  setWinnerModalSeenCount: (value: number) => void
  setWinnerModalSeenDate: (value: string) => void
  clearLeaderboardWinnings: () => void
}

export type AppStateModelType = RootViewsType & AppStatePropsType & AppStateVolatileType & AppStateViewsType & AppStateActionsType

const appStateActions = (self: AppStateModelType): AppStateActionsType => ({

  setUserFireStoreData: (data: FirestoreUserDataType): void => {
    self.userFirestoreData = data
  },

  fetchUserFireStoreData: (): void => {
    Firestore.getUserData(self.setUserFireStoreData)
  },

  updateUserFireStoreData: async (data: FirestoreUserDataType): Promise<void> => {
    await Firestore.updateUserData(data)
  },

  incrementNotificationShow: (): void => {
    self.notificationShowAttempts = self.notificationShowAttempts + 1
  },

  resetNotificationValues: (): void => {
    // for app debug only
    self.lastNotificationShownTimestamp = ''
    self.notificationShowAttempts = 0
  },

  setLastNotificationShownTimestamp: (): void => {
    self.lastNotificationShownTimestamp = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
  },

  setFirstHandPlayed: (): void => {
    if (!self.firstHandPlayed) {
      self.firstHandPlayed = true
    }
  },

  updateLastSessionDate: (newDate: string): void => {
    self.lastSessionDate = newDate
  },

  setShowPendingTransactionModal: (value: boolean): void => {
    if (self.showPendingTransactionModal !== value) {
      self.showPendingTransactionModal = value
    }
  },
  setIsBadBeatsUnlocked: (value: boolean): void => {
    if (self.isBadBeatsUnlocked !== value) {
      self.isBadBeatsUnlocked = value
    }
  },
  setIsOFPCardTrackerTipVisible: (value: boolean): void => {
    if (self.isOFPCardTrackerTipVisible !== value) {
      self.isOFPCardTrackerTipVisible = value
    }
  },
  updateAppSessionCount: (): void => {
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
      self.updateUserFireStoreData({ appSessionCount: self.appSessionCount })
      CleverTap.profileSet({ sessionCount: self.appSessionCount })
    }
    ErrorHandler.addBreadcrumb(`AppStateStore::updateAppSessionCount - appSessionCount: ${self.appSessionCount}`)
  },

  setAppSessionCount: (value: number, force?: boolean): void => {
    try {
      if (self.appSessionCount !== value) {
        self.appSessionCount = value
      }
      if (force) {
        self.updateUserFireStoreData({ appSessionCount: value })
        CleverTap.profileSet({ sessionCount: value })
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setAppSessionCount - error: ${error}`)
    }
  },

  updateAoFBuyInCount: (): void => {
    try {
      if (self.userFirestoreData?.aofBuyInCount) {
        self.aofBuyInCount = self.userFirestoreData.aofBuyInCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateAoFBuyInCount - error: ${error}`)
    }
    self.aofBuyInCount += 1
    self.updateUserFireStoreData({ aofBuyInCount: self.aofBuyInCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateAoFBuyInCount - aofBuyInCount: ${self.aofBuyInCount}`)
  },

  setAoFBuyInCount: (value: number): void => {
    try {
      if (self.aofBuyInCount !== value) {
        self.aofBuyInCount = value
      }
      self.updateUserFireStoreData({ aofBuyInCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setAoFBuyInCount - error: ${error}`)
    }
  },

  updateChipsOffloadInfoPopUpCount: (): void => {
    try {
      if (self.userFirestoreData?.chipsOffloadInfoPopUpCount) {
        self.chipsOffloadInfoPopUpCount = self.userFirestoreData.chipsOffloadInfoPopUpCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateChipsOffloadInfoPopUpCount - error: ${error}`)
    }
    self.chipsOffloadInfoPopUpCount += 1
    self.updateUserFireStoreData({ chipsOffloadInfoPopUpCount: self.chipsOffloadInfoPopUpCount })
    ErrorHandler.addBreadcrumb(
      `AppStateStore::updateChipsOffloadInfoPopUpCount - chipsOffloadInfoPopUpCount: ${self.chipsOffloadInfoPopUpCount}`
    )
  },

  setChipsOffloadInfoPopUpCount: (value: number): void => {
    try {
      if (self.chipsOffloadInfoPopUpCount !== value) {
        self.chipsOffloadInfoPopUpCount = value
      }
      self.updateUserFireStoreData({ chipsOffloadInfoPopUpCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setChipsOffloadInfoPopUpCount - error: ${error}`)
    }
  },

  updateOFCTipEnterFantasyCount: (): void => {
    try {
      if (self.userFirestoreData?.ofcTipEnterFantasyCount) {
        self.ofcTipEnterFantasyCount = self.userFirestoreData.ofcTipEnterFantasyCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipEnterFantasyCount - error: ${error}`)
    }
    self.ofcTipEnterFantasyCount = (self.ofcTipEnterFantasyCount || 0) + 1
    self.updateUserFireStoreData({ ofcTipEnterFantasyCount: self.ofcTipEnterFantasyCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipEnterFantasyCount - ofcTipEnterFantasyCount: ${self.ofcTipEnterFantasyCount}`)
  },

  setOFCTipEnterFantasyCount: (value: number): void => {
    try {
      if (self.ofcTipEnterFantasyCount !== value) {
        self.ofcTipEnterFantasyCount = value
      }
      self.updateUserFireStoreData({ ofcTipEnterFantasyCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipEnterFantasyCount - error: ${error}`)
    }
  },

  updateOFCTipReFantasyCount: (): void => {
    try {
      if (self.userFirestoreData?.ofcTipReFantasyCount) {
        self.ofcTipReFantasyCount = self.userFirestoreData.ofcTipReFantasyCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipEnterFantasyCount - error: ${error}`)
    }
    self.ofcTipReFantasyCount = (self.ofcTipReFantasyCount || 0) + 1
    self.updateUserFireStoreData({ ofcTipReFantasyCount: self.ofcTipReFantasyCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipReFantasyCount - ofcTipReFantasyCount: ${self.ofcTipReFantasyCount}`)
  },

  setOFCTipReFantasyCount: (value: number): void => {
    try {
      if (self.ofcTipReFantasyCount !== value) {
        self.ofcTipReFantasyCount = value
      }
      self.updateUserFireStoreData({ ofcTipReFantasyCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipReFantasyCount - error: ${error}`)
    }
  },

  updateOFCTipGameTypeCount: (): void => {
    try {
      if (self.userFirestoreData?.ofcTipGameTypeCount) {
        self.ofcTipGameTypeCount = self.userFirestoreData.ofcTipGameTypeCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateOFCTipGameTypeCount - error: ${error}`)
    }
    self.ofcTipGameTypeCount = (self.ofcTipGameTypeCount || 0) + 1
    self.updateUserFireStoreData({ ofcTipGameTypeCount: self.ofcTipGameTypeCount })
    ErrorHandler.addBreadcrumb(`AppStateStore::updateOFCTipGameTypeCount - ofcTipGameTypeCount: ${self.ofcTipGameTypeCount}`)
  },

  setOFCTipGameTypeCount: (value: number): void => {
    try {
      if (self.ofcTipGameTypeCount !== value) {
        self.ofcTipGameTypeCount = value
      }
      self.updateUserFireStoreData({ ofcTipGameTypeCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipGameTypeCount - error: ${error}`)
    }
  },

  updateChipsOffloadInfoTooltipCount: (): void => {
    try {
      if (self.userFirestoreData?.chipsOffloadInfoTooltipCount) {
        self.chipsOffloadInfoTooltipCount = self.userFirestoreData.chipsOffloadInfoTooltipCount
      }
    } catch (error) {
      ErrorHandler.log(`AppStateStore::updateChipsOffloadInfoTooltipCount - error: ${error}`)
    }
    self.chipsOffloadInfoTooltipCount += 1
    self.updateUserFireStoreData({ chipsOffloadInfoTooltipCount: self.chipsOffloadInfoTooltipCount })
    ErrorHandler.addBreadcrumb(
      `AppStateStore::updateChipsOffloadInfoTooltipCount - chipsOffloadInfoTooltipCount: ${self.chipsOffloadInfoTooltipCount}`
    )
  },

  setChipsOffloadInfoTooltipCount: (value: number): void => {
    try {
      if (self.chipsOffloadInfoTooltipCount !== value) {
        self.chipsOffloadInfoTooltipCount = value
      }
      self.updateUserFireStoreData({ chipsOffloadInfoTooltipCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setChipsOffloadInfoTooltipCount - error: ${error}`)
    }
  },

  updateOFCTipAutomaticPlacementCount: flow(function *() {
    try {
      if (self.userFirestoreData?.ofcTipAutomaticPlacementCount) {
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

  setOFCTipAutomaticPlacementCount: flow(function *(value: number) {
    try {
      if (self.ofcTipAutomaticPlacementCount !== value) {
        self.ofcTipAutomaticPlacementCount = value
      }
      yield self.updateUserFireStoreData({ ofcTipAutomaticPlacementCount: value })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::setOFCTipAutomaticPlacementCount - error: ${error}`)
    }
  }),

  setShowVideoPlayer: (value: boolean, videoUrl: string): void => {
    if (self.showVideoPlayer !== value) {
      self.showVideoPlayer = value
    }
    if (self.showVideoPlayer) {
      self.lastPlayedVideoUrl = videoUrl
    }
  },

  updateVideoPlayedCount: (reset = false): void => {
    if (reset) {
      self.videoPlayedCount = 1
    } else {
      self.videoPlayedCount++
    }
  },

  showFloatingVideoPlayer: (isVisible: boolean, videoUrl = '', videoWidth = 200, videoHeight = 300): void => {
    self.floatingVideoPlayerDetails = {
      isVisible,
      videoUrl,
      videoWidth,
      videoHeight
    }
  },

  setAppLanguage: (value: AppLanguage): void => {
    if (value !== self.appLanguage) {
      self.appLanguage = value
      trackEventCleverTap(TRACK_EVENTS.APP_LANGUAGE_CHANGED, self.rootStore?.AuthStore, {
        appLanguage: value,
        screenName: self.rootStore?.NavigationState.currentRouteName
      })
    }
  },

  toggleAppLanguage: (): void => {
    self.setAppLanguage(self.appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH)
  },

  closeAppDrawer: (): void => {
    self.isDrawerOpen = false
  },

  openAppDrawer: (): void => {
    self.isDrawerOpen = true
  },

  hideHowToUnlockFtdBonus: (): void => {
    self.showHowToUnlockFtd = false
  },

  setAchievedMilestone: (targetId: number, milestoneId: number): void => {
    const activeTarget = self.rootStore.UserStore.personalisedTargets?.activeTargets?.find(
      (target: { targetId: number }) => target.targetId === Number(targetId)
    )
    if (activeTarget) {
      const achievedMilestone = activeTarget.milestones?.find(
        (milestone: { milestoneId: number }) => milestone.milestoneId === Number(milestoneId)
      )
      if (achievedMilestone) {
        self.achievedMilestone = { ...achievedMilestone, targetId, targetName: activeTarget.targetName }
      }
    }
  },

  setMuteTutorialAudio: (status: boolean): void => {
    self.muteTutorialAudio = status
  },

  setProPlayerStatus: (status: boolean): void => {
    self.isProPlayer = status
  },

  updateEquityOutsTooltipCount: (): void => {
    self.equityOutsTooltipCount = (self.equityOutsTooltipCount || 0) + 1
  },

  updateUserInfoPopupTournamentCareerTip: (status: boolean): void => {
    if (self.showUserInfoPopupTournamentCareerTip !== status) {
      self.showUserInfoPopupTournamentCareerTip = status
    }
  },

  resetUserInfoPopupTournamentCareerTip: (): void => {
    self.showUserInfoPopupTournamentCareerTip = true
  },

  resetEquityOutsTooltipCount: (): void => {
    if (self.equityOutsTooltipCount !== 0) {
      self.equityOutsTooltipCount = 0
    }
  },

  setTutorialCompleted: (status: boolean): void => {
    self.tutorialCompleted = status
  },

  setAppLaunchChecksComplete: (value: boolean): void => {
    if (self.appLaunchChecksComplete !== value) {
      self.appLaunchChecksComplete = value
    }
  },

  clearAchievedMilestone: (): void => {
    self.achievedMilestone = null
  },

  setHomeScreenNpsVideoSliderPlaying: (value: boolean): void => {
    self.homeScreenNpsVideoSliderPlaying = value
  },

  setHomeScreenFocused: (value: boolean): void => {
    self.homeScreenFocused = value
  },

  setCurrentlyActiveListenerTutorial: (value: string): void => {
    self.currentlyActiveListenerTutorial = value
  },

  setTutorialMiniJourneyEvent: (value: string): void => {
    self.tutorialMiniJourneyEvent = value
  },

  incrementBadBeatPageVisitCount: (): void => {
    self.badBeatPageVisitCount += 1
  },

  setBadBeatPageVisitCount: (value: number): void => {
    self.badBeatPageVisitCount = value
  },

  setShowAllGamesModal: (value: boolean): void => {
    if (self.showAllGamesModal !== value) {
      self.showAllGamesModal = value
    }
  },

  setNudgeModalData: (value: ObjectType): void => {
    if (self.nudgeModalData !== value) {
      self.nudgeModalData = value
    }
  },

  setOutageDismissedScreens: (screens: string[]): void => {
    self.outageDismissedScreens = screens
  },

  setCompletedTxnNudgeModalData: (value: ObjectType[]): void => {
    if (self.completedTxnNudgeModalData !== value) {
      self.completedTxnNudgeModalData = value
    }
  },

  setWinnerModalSeenCount: (value: number): void => {
    self.winnerModalSeenCount = value
  },

  setWinnerModalSeenDate: (value: string): void => {
    self.winnerModalSeenDate = value
  },

  clearLeaderboardWinnings: (): void => {
    try {
      self.updateUserFireStoreData({ user_lb_winnings_v2: [] })
    } catch (error) {
      ErrorHandler.log(`AppStateStore::clearLeaderboardWinnings - error: ${error}`)
    }
  }
})

const appStateViews = (self: AppStateModelType): AppStateViewsType => ({

  get isAppLanguageEnglish(): boolean {
    return self.appLanguage === AppLanguage.ENGLISH
  },

  get isM0M3User(): boolean {
    return self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)
  },

  get userSessionType(): string | undefined {
    if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count || 10)) {
      return self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.key
    }
    return DEFAULT_SEGMENT_KEY
  },

  get showChipsOffloadInfoPopUp(): boolean {
    return self.chipsOffloadInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoPopUpCount || 3)
  },

  get showChipsOffloadInfoTooltip(): boolean {
    return self.chipsOffloadInfoTooltipCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoTooltipCount || 3)
  },

  get isLastNotificationShownToday(): boolean {
    const today = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
    return self.lastNotificationShownTimestamp === today
  },

  get showOFCTipEnterFantasy(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipEnterFantasyCount || 0) < (ofcTipConfig?.ofcTipEnterFantasyMaxCount || 2)
  },

  get showOFCTipReFantasy(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipReFantasyCount || 0) < (ofcTipConfig?.ofcTipReFantasyMaxCount || 2)
  },

  get showOFCTipGameType(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipGameTypeCount || 0) < (ofcTipConfig?.ofcTipGameTypeMaxCount || 2)
  },

  get showOFCTipAutomaticPlacement(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipAutomaticPlacementCount || 0) < (ofcTipConfig?.ofcTipAutomaticPlacementMaxCount || 2)
  },

  get leaderboardWinnings(): ObjectType[] {
    return self.rootStore.AppStateStore.userFirestoreData?.user_lb_winnings_v2
  }
})

export const AppStateModel = types
  .model<AppStateModelType>('AppStateModel')
  .extend<AppStateModelType>(withRootStore)
  .views(appStateViews)
  .actions(appStateActions)
  .props({
    appSessionCount: 0,
    lastSessionTimeStamp: 0,
    lastPlayedVideoUrl: '',
    videoPlayedCount: 0,
    appLanguage: types.optional(types.enumeration<AppLanguage>(Object.values(AppLanguage)), AppLanguage.ENGLISH),
    showHowToUnlockFtd: true,
    muteTutorialAudio: false,
    isProPlayer: false,
    equityOutsTooltipCount: 0,
    showUserInfoPopupTournamentCareerTip: true,
    aofBuyInCount: 0,
    aofStackInfoPopUpCount: 0,
    // ofc tips count
    ofcTipGameTypeCount: 0,
    ofcTipEnterFantasyCount: 0,
    ofcTipReFantasyCount: 0,
    ofcTipAutomaticPlacementCount: 0,
    // states used for hand replayer
    firstHandPlayed: false,
    animatedHandHistoryIconShown: false,
    lastSessionDate: '',
    isHowItWorksCardSeen: false,
    chipsOffloadInfoPopUpCount: 0,
    chipsOffloadInfoTooltipCount: 0,
    lastNotificationShownTimestamp: '',
    notificationShowAttempts: 0,
    isBadBeatsUnlocked: false,
    badBeatPageVisitCount: 0,
    isOFPCardTrackerTipVisible: true,
    userFirestoreData: types.frozen(null),

    // States for Tournament Winners Modal
    winnerModalSeenDate: '',
    winnerModalSeenCount: 0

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
    completedTxnNudgeModalData: []
  }))
