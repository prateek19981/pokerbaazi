import { Device } from '@baazi-games/rn-utils-device'
import { ModelActions, ModelProperties, types } from 'mobx-state-tree'

import {
  CleverTap,
  ErrorHandler,
  Firestore,
  FirestoreGlobalAppConfigType,
  FirestoreGlobalGameCashType,
  FirestoreGlobalGameType,
  FirestoreNPCSeatedUsers,
  FirestoreNPCTopRankers,
  FirestoreUserDataType,
  FirestoreUserDataTypeKeys,
  Logger
} from '@services'
import { DATE_FORMAT, formatDate, timeLeft, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import moment from 'moment'
import { DURATION_BLOCKS } from '../../screens/poker-tables/poker-table-view/poker-table-view.config.ts'
import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { RootViewsType, withRootStore } from '../extensions'
import { PokerTableType } from '../poker-tables'
import { IAICMemberData } from '../aic/aic.ts'

const APP_SESSION_DURATION = 1800000

export enum AppLanguage {
  ENGLISH = 'en',
  HINDI = 'hi'
}

type ModalType = 'BLOCKED_USER' | 'POKER_BREAK' | 'STAKE_LIMIT' | null

const RESPONSIBLE_GAMING_ERROR_MAP: { [key: number]: ModalType } = {
  5020: 'POKER_BREAK',
  5021: 'BLOCKED_USER',
  5005: 'STAKE_LIMIT',
  601: 'POKER_BREAK',
  602: 'BLOCKED_USER',
  124: 'STAKE_LIMIT'
}

const STATE_BANNED_ERROR_CODE = 5029

type RGConfigType = {
  isVisible: boolean
  isDark: boolean
  modalType?: ModalType | null
  smallBlind?: string | number
  bigBlind?: string | number
  miniGameType?: string
  animate?: boolean
}

type StateRestrictionScreen = 'TOURNAMENT_LOBBY' | 'CASH_BUYIN' | 'TABLE_BUYIN' | 'TABLE_TOP_UP' | 'PRIVATE_TABLE_LOBBY' | 'DEFAULT'

interface StateRestriction {
  enabled: boolean
  nudgeVisible: boolean
  title?: string
  subTitle?: string
  isRestricted?: boolean
  timeSpentToast?: {
    title: string
    initialIntervalMins: number
    intervalMins: number
  }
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
  firstHandPlayed: boolean
  animatedHandHistoryIconShown: boolean
  lastSessionDate: string
  isHowItWorksCardSeen: boolean
  festivitiesLastDisplayTime: number
  lastNotificationShownTimestamp: string
  notificationShowAttempts: number
  isBadBeatsUnlocked: boolean
  badBeatPageVisitCount: number
  isMiniLobbySelfRowTipVisible: boolean
  isOFPCardTrackerTipVisible: boolean
  showUserInfoPopupTournamentCareerTip: boolean
  showSkillCardTutorial: boolean
  showSkillCardTableTutorial: boolean
  skillCardFlipTipCount: number
  winnerModalSeenDate: string
  winnerModalSeenCount: number
  goatWinnerModalSeenDate: string
  goatWinnerModalSeenCount: number
  wptWinnerModalSeenDate: string
  wptWinnerModalSeenCount: number
  tournamentCompletedWidgetViewCount: number
  selfLastFireLikes: Map<string, number>
  trophiesTutorialCount: number
  reKycModalSeenDate: string
  poyLeaderBoardScreenCount: number
  poyLeaderboardHomeModalSeenDate: string
  selectedNGECashEnvironment: string
  selectedNGETourneyEnvironment: string
  debugNewTourneyDetailsDesign: boolean
  gameTableHandTaggingInfoTooltipCount: number
  pokerTvTransitionTimestamp: number

  // START: Temporary for dynamic board card delays and speeds
  flopFlip: number
  flopDelay: number
  flopSpread: number
  turnFlip: number
  // END: Temporary for dynamic board card delays and speeds

  // App configs
  configVersion: number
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
  nudgeModalData: ObjectType[] | null
  outageDismissedScreens: string[]
  completedTxnNudgeModalData: ObjectType[]
  linkingHandled: boolean
  sendKasperskyEvents: boolean
  npcTopRankers: FirestoreNPCTopRankers | null
  npcSeatedUsers: FirestoreNPCSeatedUsers | null
  fsUserData: FirestoreUserDataType | null
  rgConfig: RGConfigType
  isHomeAudioPlayed: boolean
  totalPlayersOGE: number
  totalPlayersNGE: number
  totalPlayersNGECash: number
}

type AppStateViewsType = {
  // Getters
  isAppLanguageEnglish: boolean
  isM0M3User: boolean
  userSessionType: string | undefined
  showChipsOffloadInfoPopUp: boolean
  showBombPotDoubleBoardInfoPopUp: boolean
  showInteractiveRitInfoPopup: boolean
  showRIMultipleTimesInfoPopup: boolean
  showRunItTwiceInfoPopup: boolean
  showEvCashoutInfoPopup: boolean
  bombPotDoubleBoardInfoPopUpCount: number
  showAicInfoPopUp: boolean
  aicInfoPopUpCount: number
  showChipsOffloadInfoTooltip: boolean
  isLastNotificationShownToday: boolean
  showOFCTipEnterFantasy: boolean
  showOFCTipReFantasy: boolean
  showOFCTipGameType: boolean
  showOFCTipAutomaticPlacement: boolean
  showFestivities: boolean
  leaderboardWinnings: ObjectType[]
  chipsOffloadInfoPopUpCount: number
  interactiveRitInfoPopupCount: number
  runItTwicePopupCount: number
  rIMultipleTimesInfoPopupCount: number
  evCashoutInfoPopupCount: number
  ofcTipAutomaticPlacementCount: number
  aofBuyInCount: number
  isPokerBreakEnabled: boolean
  isAccountBlocked: boolean
  pokerBreakDate: string
  ofcTipEnterFantasyCount: number
  ofcTipReFantasyCount: number
  ofcTipGameTypeCount: number
  chipsOffloadInfoTooltipCount: number
  equityOutsTooltipCount: number
  tourneyGraphQLEnabled: boolean
  ngeTourneyEnabled: boolean
  freerollGraphQLEnabled: boolean
  ngeFreerollEnabled: boolean
  isBombPotEnabled: boolean
  reKycDate: string
  personalisedTargets: ObjectType[]
  tournamentAwardDetails: ObjectType[]
  npcFreerollPrize: ObjectType
  npcPrize: ObjectType
  aicInviteData: ObjectType
  ngeEnvironmentCash: ObjectType
  ngeEnvironmentTourney: ObjectType
  isUserPartiallyBanned: boolean
  userPartiallyBannedStateId: number | null
  tdsPromotionPopupViewCount: number
  isAicScreenSeen?: boolean
  totalPlayers: number
}

type AppStateActionsType = ModelActions & {
  // Actions
  setUserFireStoreData: (data: FirestoreUserDataType) => void
  setGlobalAppConfigFireStoreData: (data: FirestoreGlobalAppConfigType) => void
  setGlobalGameFireStoreData: (data: FirestoreGlobalGameType) => void
  setGlobalGameFireStoreDataCash: (data: FirestoreGlobalGameCashType) => void
  fetchNPCRankHolders: () => (() => void) | null
  fetchUserFireStoreData: () => (() => void) | null
  fetchNPCSeatedUsers: () => (() => void) | null
  updateNPCUserSeated: (key: string) => void
  fetchGlobalAppConfigFireStoreData: () => (() => void) | null
  updateUserFireStoreData: (data: FirestoreUserDataType) => Promise<void>
  deleteUserFireStoreData: (data: FirestoreUserDataTypeKeys[]) => Promise<void>
  incrementNotificationShow: () => void
  resetNotificationValues: () => void
  setLastNotificationShownTimestamp: () => void
  setFirstHandPlayed: () => void
  updateLastSessionDate: (newDate: string) => void
  setShowPendingTransactionModal: (value: boolean) => void
  setIsBadBeatsUnlocked: (value: boolean) => void
  setIsMiniLobbySelfRowTipVisible: (value: boolean) => void
  setIsOFPCardTrackerTipVisible: (value: boolean) => void
  setShowSkillCardTutorial: (value: boolean) => void
  setShowSkillCardTableTutorial: (value: boolean) => void
  updateSkillCardFlipTipCount: () => void
  resetSkillCardFlipTipCount: () => void
  updateAppSessionCount: () => void
  setAppSessionCount: (value: number, force?: boolean) => void
  updateAoFBuyInCount: () => void
  showRGModal: (isDark: boolean, errorCode?: number, smallBlind?: string, bigBlind?: string, miniGameType?: string, animate?: boolean) => void
  hideRGModal: () => void
  shouldShowRGModal: () => boolean
  isRgErrorCode: (error: number) => boolean
  setAoFBuyInCount: (value: number) => void
  updateBombPotDoubleBoardInfoPopUpCount: () => void
  setBombPotDoubleBoardInfoPopUpCount: (value: number) => void
  updateInteractiveRitInfoPopupCount: () => void
  setInteractiveRitInfoPopupCount: (value: number) => void
  setRuntItTwicePopupCount: (value: number) => void
  updateRuntItTwicePopupCount: () => void
  updateRIMultipleTimesInfoPopupCount: () => void
  setRIMultipleTimesInfoPopupCount: (value: number) => void
  updateEVCashoutInfoPopupCount: () => void
  setEVCashoutInfoPopupCount: (value: number) => void
  setAicInfoPopUpCount: (value: number) => void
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
  showFloatingVideoPlayer: (isVisible: boolean, videoUrl?: string, videoWidth?: number, videoHeight?: number) => void
  setAppLanguage: (value: AppLanguage) => void
  toggleAppLanguage: () => void
  closeAppDrawer: () => void
  openAppDrawer: () => void
  hideHowToUnlockFtdBonus: () => void
  setAchievedMilestone: (targetId: number, milestoneId: number) => void
  setMuteTutorialAudio: (status: boolean) => void
  setProPlayerStatus: (status: boolean) => void
  updateEquityOutsTooltipCount: () => void
  setTutorialCompleted: (status: boolean) => void
  setAppLaunchChecksComplete: (value: boolean) => void
  clearAchievedMilestone: () => void
  setHomeScreenNpsVideoSliderPlaying: (value: boolean) => void
  setHomeScreenFocused: (value: boolean) => void
  setCurrentlyActiveListenerTutorial: (value: string) => void
  setTutorialMiniJourneyEvent: (value: string) => void
  incrementBadBeatPageVisitCount: () => void
  incrementGameTableHandTaggingInfoTooltipCount: () => void
  setBadBeatPageVisitCount: (value: number) => void
  setShowAllGamesModal: (value: boolean) => void
  setNudgeModalData: (value: ObjectType[]) => void
  setOutageDismissedScreens: (screens: string[]) => void
  setCompletedTxnNudgeModalData: (value: ObjectType[]) => void
  setWinnerModalSeenCount: (value: number) => void
  setWinnerModalSeenDate: (value: string) => void
  setGoatWinnerModalSeenCount: (value: number) => void
  setGoatWinnerModalSeenDate: (value: string) => void
  setWPTWinnerModalSeenCount: (value: number) => void
  setWPTWinnerModalSeenDate: (value: string) => void
  setNPCTopRankers: (value: FirestoreNPCTopRankers) => void
  setNPCSeatedUsers: (value: FirestoreNPCSeatedUsers) => void
  clearLeaderboardWinnings: () => void
  setLinkingHandled: (value: boolean) => void
  setSendKasperskyEvents: (value: boolean) => void
  clearAppStateData: () => void
  clearTournamentAwardDetails: () => void
  getUserStateRestrictedInfo: (screen?: StateRestrictionScreen) => StateRestriction
  toggleDebugNewTourneyDetailsDesign: () => void

  // START: Temporary for dynamic board card delays and speeds
  setFlopFlip: (value: number) => void
  setFlopDelay: (value: number) => void
  setFlopSpread: (value: number) => void
  setTurnFlip: (value: number) => void
  // END: Temporary for dynamic board card delays and speeds
}

export type AppStateModelType = RootViewsType & AppStatePropsType & AppStateVolatileType & AppStateViewsType & AppStateActionsType

const appStateActions = (self: AppStateModelType): AppStateActionsType => ({
  // START: Temporary for dynamic board card delays and speeds
  setFlopFlip: (value: number): void => {
    self.flopFlip = value
  },

  setFlopDelay: (value: number): void => {
    self.flopDelay = value
  },

  setFlopSpread: (value: number): void => {
    self.flopSpread = value
  },

  setTurnFlip: (value: number): void => {
    self.turnFlip = value
  },
  // END: Temporary for dynamic board card delays and speeds

  toggleDebugNewTourneyDetailsDesign: (): void => {
    self.debugNewTourneyDetailsDesign = !self.debugNewTourneyDetailsDesign
  },

  setUserFireStoreData: (data: FirestoreUserDataType): void => {
    if (!self.fsUserData) {
      self.appSessionCount = data.appSessionCount || 0
      self.updateAppSessionCount()
    }
    if (data.aic_membership_details) {
      const aicFirestoreData = {
        aicActiveMember: data.aic_membership_details.aic_active_member || false,
        isPowerActive: data.aic_membership_details.is_power_active || false,
        membershipExpiryDate: data.aic_membership_details.membership_expiry_date || '',
        powerUpStartTime: data.aic_membership_details.power_up_start_time || '',
        powerUpEndTime: data.aic_membership_details.power_up_end_time || '',
        powerUpUsedCount: data.aic_membership_details.power_up_used_count || 0,
        totalPowerUpCount: data.aic_membership_details.total_power_up_count || 0
      }
      self.rootStore.AICStore.updateAicMemberData(aicFirestoreData)
      self.rootStore.PokerTables?.openTables?.forEach?.((table: PokerTableType) => {
        table.c?.fireAnimationEvent('table-update-latest-aic-status', {
          seatId: table.c?.gameState?.userSeatId,
          userId: self.rootStore.AuthStore?.userId,
          data: aicFirestoreData as IAICMemberData,
          timestamp: Date.now()
        })
      })
    }
    self.fsUserData = data
  },

  setGlobalAppConfigFireStoreData: (data: FirestoreGlobalAppConfigType): void => {
    if (self.configVersion !== data.configVersion) {
      self.configVersion = data.configVersion || 0
      self.rootStore.AppStaticConfigStore.fetchAppStaticConfig(true)
    }
  },

  setGlobalGameFireStoreData: (data: FirestoreGlobalGameType): void => {
    self.totalPlayersNGE = Object.values(data.online_player_count).reduce((previousValue, currentValue) => previousValue + Number(currentValue.user_count || 0), 0)
  },

  setGlobalGameFireStoreDataCash: (data: FirestoreGlobalGameCashType): void => {
    self.totalPlayersNGECash = data.total_players
  },

  fetchNPCRankHolders: (): (() => void) | null => Firestore.getNPCRankHolder((data: FirestoreNPCTopRankers) => {
    const { npcEnabled } = self.rootStore.AppStaticConfigStore.npcGlorifyConfig
    if (!npcEnabled || !data) {
      return
    }

    self.setNPCTopRankers(data)
    self.rootStore.PokerTables?.openTables?.forEach?.((table: PokerTableType) => {
      table.c?.fireAnimationEvent('table-update-npc-user', { animate: true })
    })
  }),

  fetchNPCSeatedUsers: (): (() => void) | null => Firestore.getNPCSeatedUsers((data: FirestoreNPCSeatedUsers) => {

    const { npcEnabled, toastDescription, toastDuration = 5 } = self.rootStore.AppStaticConfigStore.npcGlorifyConfig
    if (!npcEnabled || !self.npcTopRankers || !data) {
      return
    }

    self.rootStore.PokerTables.openTables?.forEach?.((table: PokerTableType) => {
      self.npcTopRankers && Object.keys(self.npcTopRankers).forEach((topRankerUserId) => {
        if (table?.tourneyId) {
          const key = `T${table.tourneyId}_U${topRankerUserId}`

          // check for new entry in seated npc users
          if (data[key] && !self.npcSeatedUsers?.[key] && self.npcTopRankers) {
            const npcUser = self.npcTopRankers[topRankerUserId]

            // show toast
            self.rootStore.ToasterStore?.showTourneyNotification({
              title: `${npcUser.username} from ${npcUser.user_state}`,
              description: toastDescription,
              notification_trigger_time: '20',
              messageId: 1, // Fixed ID to manage multiple notifications within a defined threshold
              isNPCNotification: true,
              npcNotificationParams: {
                table,
                npcUserId: topRankerUserId,
                toastDuration: toastDuration * 1000
              }
            })

            table.c?.fireAnimationEvent('table-update-npc-user', { animate: true })
          }
        }
      })
    })
    self.setNPCSeatedUsers(data)
  }),

  updateNPCUserSeated: (key: string): void => {
    const { npcEnabled } = self.rootStore.AppStaticConfigStore.npcGlorifyConfig
    if (npcEnabled && !self.npcSeatedUsers?.[key]) {
      const data = {}
      data[key] = true
      Firestore.updateNPCSeatedUser(data)
    }
  },

  fetchUserFireStoreData: (): (() => void) | null => Firestore.getUserData(self.setUserFireStoreData),

  fetchGlobalAppConfigFireStoreData: (): (() => void) | null => Firestore.getGlobalAppConfigData(self.setGlobalAppConfigFireStoreData),

  fetchGlobalGameData: (): void => {
    Firestore.getGlobalGameData(self.setGlobalGameFireStoreData)
    // TODO: To be removed after server code is deployed on cash server.
    Firestore.getGlobalGameDataCash(self.setGlobalGameFireStoreDataCash)
  },

  updateUserFireStoreData: async (data: FirestoreUserDataType): Promise<void> => {
    await Firestore.updateUserData(data)
  },

  deleteUserFireStoreData: async (data: FirestoreUserDataTypeKeys[]): Promise<void> => {
    await Firestore.deleteUserData(data)
  },

  showRGModal: (isDark = true, errorCode?: number, smallBlind?: string, bigBlind?: string, miniGameType?: string, animate = true): void => {
    let modalType: ModalType | undefined

    if (self.isAccountBlocked) {
      modalType = 'BLOCKED_USER'
    } else if (self.isPokerBreakEnabled) {
      modalType = 'POKER_BREAK'
    } else if (errorCode) {
      modalType = RESPONSIBLE_GAMING_ERROR_MAP[errorCode]
    }
    if (modalType) {
      self.rgConfig = {
        modalType,
        isDark,
        isVisible: true,
        bigBlind,
        miniGameType,
        smallBlind,
        animate
      }
    }
  },
  hideRGModal: (): void => {
    self.rgConfig = {
      modalType: undefined,
      isDark: false,
      isVisible: false,
      bigBlind: '',
      miniGameType: '',
      smallBlind: '',
      animate: true
    }
  },

  shouldShowRGModal(): boolean {
    return self.isAccountBlocked || self.isPokerBreakEnabled
  },

  isRgErrorCode(error: number): boolean {
    return error in RESPONSIBLE_GAMING_ERROR_MAP
  },

  isStateBannedCode(errorCode: number): boolean {
    return errorCode == STATE_BANNED_ERROR_CODE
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

  setIsMiniLobbySelfRowTipVisible: (value: boolean): void => {
    if (self.isMiniLobbySelfRowTipVisible !== value) {
      self.isMiniLobbySelfRowTipVisible = value
    }
  },

  setIsOFPCardTrackerTipVisible: (value: boolean): void => {
    if (self.isOFPCardTrackerTipVisible !== value) {
      self.isOFPCardTrackerTipVisible = value
    }
  },

  setShowSkillCardTutorial: (value: boolean): void => {
    if (self.showSkillCardTutorial !== value) {
      self.showSkillCardTutorial = value
    }
  },

  setShowSkillCardTableTutorial: (value: boolean): void => {
    if (self.showSkillCardTableTutorial !== value) {
      self.showSkillCardTableTutorial = value
    }
  },

  updateSkillCardFlipTipCount: (): void => {
    self.skillCardFlipTipCount = (self.skillCardFlipTipCount || 0) + 1
  },

  resetSkillCardFlipTipCount: (): void => {
    if (self.skillCardFlipTipCount !== 0) {
      self.skillCardFlipTipCount = 0
    }
  },

  updateAppSessionCount: (): void => {
    const date = Date.now()
    if (self.lastSessionTimeStamp + APP_SESSION_DURATION < date) {
      self.lastSessionTimeStamp = date
      self.appSessionCount += 1
      self.updateUserFireStoreData({ appSessionCount: self.appSessionCount })
      CleverTap.profileSet({ sessionCount: self.appSessionCount })
    }
    self.rootStore.AppStaticConfigStore.fetchAppStaticConfig()
    ErrorHandler.addBreadcrumb(`AppStateStore::updateAppSessionCount - appSessionCount: ${self.appSessionCount}`)
  },

  setAppSessionCount: (value: number): void => {
    try {
      self.appSessionCount = value
      self.updateUserFireStoreData({ appSessionCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setAppSessionCount - error: ${error}`, error)
    }
  },

  updateAoFBuyInCount: (): void => {
    self.setAoFBuyInCount(self.aofBuyInCount + 1)
  },

  setAoFBuyInCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ aofBuyInCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setAoFBuyInCount - error: ${error}`, error)
    }
  },

  setFestivitiesLastDisplayTime: (value: number): void => {
    self.festivitiesLastDisplayTime = value
  },

  setBombPotDoubleBoardInfoPopUpCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ bombPotDoubleBoardInfoPopUpCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setBombPotDoubleBoardInfoPopUpCount - error: ${error}`, error)
    }
  },

  updateBombPotDoubleBoardInfoPopUpCount: (): void => {
    self.setBombPotDoubleBoardInfoPopUpCount(self.bombPotDoubleBoardInfoPopUpCount + 1)
  },

  setAicInfoPopUpCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ aicInfoPopUpCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setAicInfoPopUpCount - error: ${error}`, error)
    }
  },

  updateChipsOffloadInfoPopUpCount: (): void => {
    self.setChipsOffloadInfoPopUpCount(self.chipsOffloadInfoPopUpCount + 1)
  },

  setChipsOffloadInfoPopUpCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ chipsOffloadInfoPopUpCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setChipsOffloadInfoPopUpCount - error: ${error}`, error)
    }
  },

  setInteractiveRitInfoPopupCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ interactiveRitInfoPopupCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setInteractiveRitInfoPopupCount - error: ${error}`, error)
    }
  },

  updateInteractiveRitInfoPopupCount: (): void => {
    self.setInteractiveRitInfoPopupCount(self.interactiveRitInfoPopupCount + 1)
  },

  setRIMultipleTimesInfoPopupCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ rIMultipleTimesInfoPopupCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setRIMultipleTimesInfoPopupCount - error: ${error}`, error)
    }
  },

  updateRIMultipleTimesInfoPopupCount: (): void => {
    self.setRIMultipleTimesInfoPopupCount(self.rIMultipleTimesInfoPopupCount + 1)
  },

  setRuntItTwicePopupCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ runItTwiceInfoPopupCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setRuntItTwicePopupCount - error: ${error}`, error)
    }
  },
  updateRuntItTwicePopupCount: (): void => {
    self.setRuntItTwicePopupCount(self.runItTwicePopupCount + 1)
  },

  setEVCashoutInfoPopupCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ evCashoutInfoPopupCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setEVCashoutInfoPopupCount - error: ${error}`, error)
    }
  },

  updateEVCashoutInfoPopupCount: (): void => {
    self.setEVCashoutInfoPopupCount(self.evCashoutInfoPopupCount + 1)
  },

  updateOFCTipEnterFantasyCount: (): void => {
    self.setOFCTipEnterFantasyCount(self.ofcTipEnterFantasyCount + 1)
  },

  setOFCTipEnterFantasyCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ ofcTipEnterFantasyCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setOFCTipEnterFantasyCount - error: ${error}`, error)
    }
  },

  updateOFCTipReFantasyCount: (): void => {
    self.setOFCTipReFantasyCount(self.ofcTipReFantasyCount + 1)
  },

  setOFCTipReFantasyCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ ofcTipReFantasyCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setOFCTipReFantasyCount - error: ${error}`, error)
    }
  },

  updateOFCTipGameTypeCount: (): void => {
    self.setOFCTipGameTypeCount(self.ofcTipGameTypeCount + 1)
  },

  setOFCTipGameTypeCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ ofcTipGameTypeCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setOFCTipGameTypeCount - error: ${error}`, error)
    }
  },

  updateChipsOffloadInfoTooltipCount: (): void => {
    self.setChipsOffloadInfoTooltipCount(self.chipsOffloadInfoTooltipCount + 1)
  },

  setChipsOffloadInfoTooltipCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ chipsOffloadInfoTooltipCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setChipsOffloadInfoTooltipCount - error: ${error}`, error)
    }
  },

  updateOFCTipAutomaticPlacementCount: (): void => {
    self.setOFCTipAutomaticPlacementCount(self.ofcTipAutomaticPlacementCount + 1)
  },

  setOFCTipAutomaticPlacementCount: (value: number): void => {
    try {
      self.updateUserFireStoreData({ ofcTipAutomaticPlacementCount: value })
    } catch (error) {
      Logger.error(`AppStateStore::setOFCTipAutomaticPlacementCount - error: ${error}`, error)
    }
  },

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

  updateExpiredPersonalisedTargets: (): void => {
    const personalisedTarget = self.fsUserData?.personalisedTarget || []
    personalisedTarget.forEach((target) => {
      if (target.targetId && target.expiryDate && target.isSeen === false) {
        target.isSeen = true
      }
    })
    self.updateUserFireStoreData({ personalisedTarget })
  },

  setMuteTutorialAudio: (status: boolean): void => {
    self.muteTutorialAudio = status
  },

  setProPlayerStatus: (status: boolean): void => {
    self.isProPlayer = status
  },

  updateEquityOutsTooltipCount: (): void => {
    try {
      self.updateUserFireStoreData({ equityOutsTooltipCount: (self.equityOutsTooltipCount || 0) + 1 })
    } catch (error) {
      Logger.error(`AppStateStore::updateEquityOutsTooltipCount - error: ${error}`, error)
    }
  },

  updateUserInfoPopupTournamentCareerTip: (status: boolean): void => {
    if (self.showUserInfoPopupTournamentCareerTip !== status) {
      self.showUserInfoPopupTournamentCareerTip = status
    }
  },

  // state restriction

  getUserStateRestrictedInfo: (screen: StateRestrictionScreen = 'DEFAULT'): StateRestriction => {

    const result: StateRestriction = { enabled: false, nudgeVisible: false, isRestricted: false }

    const stateId = self.userPartiallyBannedStateId
    const banned = self.isUserPartiallyBanned

    if (stateId && banned) {
      const { enabled, statesConfig } = self.rootStore.AppStaticConfigStore.stateRestrictionConfig ?? {}
      const state = statesConfig?.[stateId]
      result.enabled = banned && enabled && state?.enable
      result.timeSpentToast = state?.timeSpentToast

      if (result.enabled && screen) {
        const currentHour = new Date().getHours()
        const { warningTime, restrictionTime, screenConfig } = state ?? {}

        const data = screenConfig[screen] ?? screenConfig.DEFAULT
        result.title = data.error?.title
        result.subTitle = data.error?.subTitle

        const isCurrentHourInRange = (hour: number, start: number, end: number): boolean => {
          if (start > end) {
            return hour < end || hour >= start
          }
          return start <= hour && hour < end
        }

        const isRestricted = data.error?.alwaysEnabled || isCurrentHourInRange(currentHour, restrictionTime.start, restrictionTime.end)
        const isWarning = data.warning?.alwaysEnabled || isCurrentHourInRange(currentHour, warningTime.start, warningTime.end)

        if (isRestricted || isWarning) {
          result.nudgeVisible = true
          result.isRestricted = isRestricted

          if (!isRestricted && data.warning) {
            result.title = data.warning.title
            result.subTitle = data.warning.subTitle
          }
        }
      }
    }

    return result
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

  incrementGameTableHandTaggingInfoTooltipCount: (): void => {
    self.gameTableHandTaggingInfoTooltipCount += 1
  },

  setBadBeatPageVisitCount: (value: number): void => {
    self.badBeatPageVisitCount = value
  },

  setShowAllGamesModal: (value: boolean): void => {
    if (self.showAllGamesModal !== value) {
      self.showAllGamesModal = value
    }
  },

  setNudgeModalData: (value: ObjectType[]): void => {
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

  setGoatWinnerModalSeenCount: (value: number): void => {
    self.goatWinnerModalSeenCount = value
  },

  setGoatWinnerModalSeenDate: (value: string): void => {
    self.goatWinnerModalSeenDate = value
  },

  setWPTWinnerModalSeenCount: (value: number): void => {
    self.wptWinnerModalSeenCount = value
  },

  setWPTWinnerModalSeenDate: (value: string): void => {
    self.wptWinnerModalSeenDate = value
  },

  setLinkingHandled: (value: boolean): void => {
    self.linkingHandled = value
  },

  setSendKasperskyEvents: (value: boolean): void => {
    self.sendKasperskyEvents = value
  },
  setNPCTopRankers: (value: FirestoreNPCTopRankers): void => {
    self.npcTopRankers = value
  },

  setNPCSeatedUsers: (value: FirestoreNPCSeatedUsers): void => {
    self.npcSeatedUsers = value
  },

  resetHandleLinking(): void {
    self.setLinkingHandled(false)
  },

  clearLeaderboardWinnings: (): void => {
    try {
      self.deleteUserFireStoreData(['user_lb_winnings_v2'])
    } catch (error) {
      Logger.error(`AppStateStore::clearLeaderboardWinnings - error: ${error}`, error)
    }
  },

  clearTournamentAwardDetails: (): void => {
    try {
      self.deleteUserFireStoreData(['tournament_awards_details'])
    } catch (error) {
      Logger.error(`AppStateStore::clearTournamentAwardDetails - error: ${error}`, error)
    }
  },

  updateReKycModalDate: (): void => {
    const currentDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
    if (currentDate != self.reKycModalSeenDate) self.reKycModalSeenDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
  },

  updatePoyLeaderboardHomeModalSeenDate: (): void => {
    const currentDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
    if (currentDate != self.poyLeaderboardHomeModalSeenDate)
      self.poyLeaderboardHomeModalSeenDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
  },

  updatePoyLeaderBoardScreenCount: (count: number): void => {
    self.poyLeaderBoardScreenCount = count
  },

  updateTournamentCompletedWidgetViewCount: (count: number): void => {
    self.tournamentCompletedWidgetViewCount = count
  },

  updateTutorialTrophiesCount: (count: number): void => {
    self.trophiesTutorialCount = count
  },

  setUserLikes: (userId: string, likes: number): void => {
    self.selfLastFireLikes.set(userId, likes)
  },

  deleteNpcFreerollData: (): void => {
    self.deleteUserFireStoreData(['npc_freeroll_prize'])
  },

  deleteNpcPrizeData: (): void => {
    self.deleteUserFireStoreData(['npc_prize'])
  },

  deleteAicInviteData: (): void => {
    self.deleteUserFireStoreData(['aic'])
  },

  setSelectedNGECashEnvironment: (value: string): void => {
    self.selectedNGECashEnvironment = value
  },

  setSelectedNGETourneyEnvironment: (value: string): void => {
    self.selectedNGETourneyEnvironment = value
  },

  updateTdsPromotionPopupViewCount: (): void => {
    try {
      self.updateUserFireStoreData({ tdsPromotionPopupViewCount: (self.tdsPromotionPopupViewCount || 0) + 1 })
    } catch (error) {
      Logger.error(`AppStateStore::updateTdsPromotionPopupViewCount - error: ${error}`, error)
    }
  },

  updateAicSeenData: (): void => {
    try {
      self.updateUserFireStoreData({ isAicScreenSeen: true })
    } catch (error) {
      Logger.error(`AppStateStore::updateAicSeenData - error: ${error}`, error)
    }
  },

  setIsHomeAudioPlayed: (value: boolean): void => {
    self.isHomeAudioPlayed = value
  },

  setTotalPlayersOGE: (value: number): void => {
    self.totalPlayersOGE = value || 0
  },

  clearAppStateData: (): void => {
    self.appSessionCount = 0
    self.lastSessionTimeStamp = 0
    self.lastPlayedVideoUrl = ''
    self.videoPlayedCount = 0
    self.appLanguage = AppLanguage.ENGLISH
    self.showHowToUnlockFtd = true
    self.muteTutorialAudio = false
    self.isProPlayer = false
    self.showUserInfoPopupTournamentCareerTip = true
    // states used for hand replayer
    self.firstHandPlayed = false
    self.animatedHandHistoryIconShown = false
    self.lastSessionDate = ''
    self.isHowItWorksCardSeen = false
    self.lastNotificationShownTimestamp = ''
    self.notificationShowAttempts = 0
    self.isBadBeatsUnlocked = false
    self.badBeatPageVisitCount = 0
    self.isMiniLobbySelfRowTipVisible = true
    self.isOFPCardTrackerTipVisible = true
    // States for Tournament Winners Modal
    self.winnerModalSeenDate = ''
    self.winnerModalSeenCount = 0
    self.goatWinnerModalSeenDate = ''
    self.goatWinnerModalSeenCount = 0
    self.wptWinnerModalSeenDate = ''
    self.wptWinnerModalSeenCount = 0

    self.fsUserData = null
    self.isGameAuthNetworkError = false
    self.showHowToPlayPokerModal = false
    self.showPendingTransactionModal = false
    self.showVideoPlayer = false
    self.floatingVideoPlayerDetails = { isVisible: false, videoUrl: '', videoWidth: 200, videoHeight: 300 }
    self.achievedMilestone = null
    self.rgConfig = {
      isDark: false,
      isVisible: false,
      modalType: null,
      smallBlind: '',
      bigBlind: '',
      miniGameType: ''
    }
    self.isDrawerOpen = false
    self.tutorialCompleted = false
    self.showNpsShortVideo = false
    self.showAllGamesModal = false
    self.homeScreenNpsVideoSliderPlaying = false
    self.homeScreenNpsVideoSliderLayout = {}
    self.homeScreenFocused = false
    self.currentlyActiveListenerTutorial = ''
    self.tutorialMiniJourneyEvent = ''
    self.nudgeModalData = []
    self.outageDismissedScreens = []
    self.completedTxnNudgeModalData = []
    self.gameTableHandTaggingInfoTooltipCount = 0
  }
})

const appStateViews = (self: AppStateModelType): AppStateViewsType => ({
  get isAppLanguageEnglish(): boolean {
    return self.appLanguage === AppLanguage.ENGLISH
  },

  get isM0M3User(): boolean {
    return self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count ?? 10)
  },

  get userSessionType(): string | undefined {
    if (self.appSessionCount <= (self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.count ?? 10)) {
      return self.rootStore?.AppStaticConfigStore?.sessionConfig?.newUserSession?.key
    }
    return DEFAULT_SEGMENT_KEY
  },

  get showBombPotDoubleBoardInfoPopUp(): boolean {
    return self.bombPotDoubleBoardInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.bombPotConfig?.maxInfoPopUpCount ?? 3)
  },

  get showAicInfoPopUp(): boolean {
    return self.rootStore?.AppStaticConfigStore?.aicConfig?.table?.enabled && self.aicInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.aicConfig?.aicInfoPopUpMaxCount ?? 1)
  },

  get showChipsOffloadInfoPopUp(): boolean {
    return self.chipsOffloadInfoPopUpCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoPopUpCount ?? 0)
  },

  get showInteractiveRitInfoPopup(): boolean {
    return self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && self.interactiveRitInfoPopupCount < (self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.maxInteractiveRitInfoPopUpCount ?? 0)
  },

  get showRunItTwiceInfoPopup(): boolean {
    return self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && self.runItTwicePopupCount < (self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.maxRunItTwicePopupCount ?? 0)
  },

  get showRIMultipleTimesInfoPopup(): boolean {
    return self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && self.rIMultipleTimesInfoPopupCount < (self.rootStore?.AppStaticConfigStore?.interactiveRitConfig?.maxRIMultipleTimesInfoPopUpCount ?? 0)
  },

  get showEvCashoutInfoPopup(): boolean {
    return self.rootStore?.AppStaticConfigStore?.evCashoutConfig?.isEvCashoutEnabled && self.evCashoutInfoPopupCount < (self.rootStore?.AppStaticConfigStore?.evCashoutConfig?.maxEvCashoutInfoPopUpCount ?? 0)
  },

  get showChipsOffloadInfoTooltip(): boolean {
    return self.chipsOffloadInfoTooltipCount < (self.rootStore?.AppStaticConfigStore?.cashGameConfig?.maxInfoTooltipCount ?? 3)
  },

  get isLastNotificationShownToday(): boolean {
    const today = formatDate(new Date(), DATE_FORMAT.DD_MMMM_YYYY)
    return self.lastNotificationShownTimestamp === today
  },

  get showOFCTipEnterFantasy(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipEnterFantasyCount || 0) < (ofcTipConfig?.ofcTipEnterFantasyMaxCount ?? 2)
  },

  get showOFCTipReFantasy(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipReFantasyCount || 0) < (ofcTipConfig?.ofcTipReFantasyMaxCount ?? 2)
  },

  get showOFCTipGameType(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false
    return (self.ofcTipGameTypeCount || 0) < (ofcTipConfig?.ofcTipGameTypeMaxCount ?? 2)
  },

  get showOFCTipAutomaticPlacement(): boolean {
    const ofcTipConfig = self.rootStore.AppStaticConfigStore.ofcGameConfig?.ofcTipConfig
    if (!ofcTipConfig.enabled) return false

    return self.ofcTipAutomaticPlacementCount < (ofcTipConfig?.ofcTipAutomaticPlacementMaxCount ?? 2)
  },

  get leaderboardWinnings(): ObjectType[] {
    return self.fsUserData?.user_lb_winnings_v2 || []
  },

  get showFestivities(): boolean {
    if (self.rootStore?.AppStaticConfigStore?.festivitiesConfig?.isEnabled) {
      const timeNow = Date.now()
      const diff = timeNow - (self.festivitiesLastDisplayTime ?? 0)
      const minutes = diff / 60000
      if (minutes > self.rootStore?.AppStaticConfigStore?.festivitiesConfig?.intervalDurationInMins) {
        self.setFestivitiesLastDisplayTime(timeNow)
        return true
      }
    }
    return false
  },

  get bombPotDoubleBoardInfoPopUpCount(): number {
    return self.fsUserData?.bombPotDoubleBoardInfoPopUpCount ?? 0
  },

  get aicInfoPopUpCount(): number {
    return self.fsUserData?.aicInfoPopUpCount ?? 0
  },

  get chipsOffloadInfoPopUpCount(): number {
    return self.fsUserData?.chipsOffloadInfoPopUpCount || 0
  },

  get interactiveRitInfoPopupCount(): number {
    return self.fsUserData?.interactiveRitInfoPopupCount || 0
  },

  get rIMultipleTimesInfoPopupCount(): number {
    return self.fsUserData?.rIMultipleTimesInfoPopupCount || 0
  },

  get runItTwicePopupCount(): number {
    return self.fsUserData?.runItTwiceInfoPopupCount || 0
  },

  get evCashoutInfoPopupCount(): number {
    return self.fsUserData?.evCashoutInfoPopupCount || 0
  },

  get isPokerBreakEnabled(): boolean {
    const isBreakActive = self.fsUserData?.poker_break?.status?.toLowerCase?.() === 'active'
    const isDateValid = self.fsUserData?.poker_break?.end_date ? moment(self.fsUserData?.poker_break?.end_date).isAfter(moment()) : false
    return isBreakActive && isDateValid
  },

  get pokerBreakDate(): string {
    return timeLeft(self.fsUserData?.poker_break?.end_date) || '0'
  },

  get isAccountBlocked(): boolean {
    return self.fsUserData?.account_status?.toLowerCase() === 'blocked'
  },

  get ofcTipAutomaticPlacementCount(): number {
    return self.fsUserData?.ofcTipAutomaticPlacementCount || 0
  },

  get aofBuyInCount(): number {
    return self.fsUserData?.aofBuyInCount || 0
  },

  get ofcTipEnterFantasyCount(): number {
    return self.fsUserData?.ofcTipEnterFantasyCount || 0
  },

  get ofcTipReFantasyCount(): number {
    return self.fsUserData?.ofcTipReFantasyCount || 0
  },

  get ofcTipGameTypeCount(): number {
    return self.fsUserData?.ofcTipGameTypeCount || 0
  },

  get chipsOffloadInfoTooltipCount(): number {
    return self.fsUserData?.chipsOffloadInfoTooltipCount || 0
  },

  get equityOutsTooltipCount(): number {
    return self.fsUserData?.equityOutsTooltipCount || 0
  },

  get tournamentAwardDetails(): ObjectType[] {
    return self.fsUserData?.tournament_awards_details || []
  },

  get tourneyGraphQLEnabled(): boolean {
    return self.rootStore.AppStaticConfigStore.tournamentConfig?.tourneyGraphQLEnabled
  },

  get ngeTourneyEnabled(): boolean {
    return self.rootStore.AppStaticConfigStore.tournamentConfig?.ngeTourneyEnabled
  },

  get freerollGraphQLEnabled(): boolean {
    return self.rootStore.AppStaticConfigStore.tournamentConfig?.freerollGraphQLEnabled
  },

  get ngeFreerollEnabled(): boolean {
    return self.rootStore.AppStaticConfigStore.tournamentConfig?.ngeFreerollEnabled
  },

  get isBombPotEnabled(): boolean {
    return self.rootStore.AppStaticConfigStore?.bombPotConfig?.isBombPotEnabled || false
  },

  get reKycDate(): string {
    return self.fsUserData?.kyc_expiry_date || ''
  },

  get personalisedTargets(): ObjectType[] {
    return self.fsUserData?.personalisedTarget || []
  },

  get npcFreerollPrize(): ObjectType {
    return self.fsUserData?.npc_freeroll_prize || {}
  },

  get npcPrize(): ObjectType {
    return self.fsUserData?.npc_prize || {}
  },

  get aicInviteData(): ObjectType {
    return self.fsUserData?.aic || {}
  },

  get isUserPartiallyBanned(): boolean {
    return self.rootStore.UserStore.userPartialBanned
  },

  get userPartiallyBannedStateId(): number {
    return self.rootStore.UserStore.userPartialBannedStateId
  },

  get ngeEnvironmentCash(): ObjectType {
    return self.rootStore.AppStaticConfigStore.ngeEnvConfig.ngeEnvList.find((environment: { key: string }) => environment.key === self.selectedNGECashEnvironment) || self.rootStore.AppStaticConfigStore.ngeEnvConfig.ngeEnvList[0]
  },

  get ngeEnvironmentTourney(): ObjectType {
    return self.rootStore.AppStaticConfigStore.ngeEnvConfig.ngeTourEnvList.find((environment: { key: string }) => environment.key === self.selectedNGETourneyEnvironment) || self.rootStore.AppStaticConfigStore.ngeEnvConfig.ngeTourEnvList[0]
  },

  get tdsPromotionPopupViewCount(): number {
    return self.fsUserData?.tdsPromotionPopupViewCount || 0
  },

  get isAicScreenSeen(): boolean | undefined {
    return self.fsUserData ? self.fsUserData.isAicScreenSeen : true
  },

  get totalPlayers(): number {
    return (self.totalPlayersOGE || 0) + (self.totalPlayersNGE || 0) + (self.totalPlayersNGECash || 0)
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
    // states used for hand replayer
    firstHandPlayed: false,
    animatedHandHistoryIconShown: false,
    lastSessionDate: '',
    isHowItWorksCardSeen: false,
    lastNotificationShownTimestamp: '',
    notificationShowAttempts: 0,
    isBadBeatsUnlocked: false,
    badBeatPageVisitCount: 0,
    isOFPCardTrackerTipVisible: true,
    // Tournament Helpers
    isMiniLobbySelfRowTipVisible: true,
    // Game Career
    showUserInfoPopupTournamentCareerTip: true,
    showSkillCardTutorial: true,
    showSkillCardTableTutorial: true,
    skillCardFlipTipCount: 0,
    // States for Tournament Winners Modal
    winnerModalSeenDate: '',
    winnerModalSeenCount: 0,
    goatWinnerModalSeenDate: '',
    goatWinnerModalSeenCount: 0,
    wptWinnerModalSeenDate: '',
    wptWinnerModalSeenCount: 0,
    tournamentCompletedWidgetViewCount: types.optional(types.number, 0),
    reKycModalSeenDate: '',
    festivitiesLastDisplayTime: 0,
    poyLeaderBoardScreenCount: 0,
    poyLeaderboardHomeModalSeenDate: '',
    configVersion: 0,
    selectedNGECashEnvironment: Device.isProd ? 'prod' : 'qa',
    selectedNGETourneyEnvironment: Device.isProd ? 'prod' : 'multi-cluster',
    selfLastFireLikes: types.map(types.number),
    debugNewTourneyDetailsDesign: false,
    gameTableHandTaggingInfoTooltipCount: 0,

    // START: Temporary for dynamic board card delays and speeds
    flopFlip: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP,
    flopDelay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY,
    flopSpread: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD,
    turnFlip: DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP,
    // END: Temporary for dynamic board card delays and speeds

    pokerTvTransitionTimestamp: 0
  })
  .volatile(() => ({
    fsUserData: null,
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
    rgConfig: {
      isDark: false,
      isVisible: false,
      modalType: null,
      smallBlind: '',
      bigBlind: '',
      miniGameType: ''
    },
    appLaunchChecksComplete: false,
    homeScreenNpsVideoSliderPlaying: false,
    homeScreenNpsVideoSliderLayout: {},
    homeScreenFocused: false,
    currentlyActiveListenerTutorial: '',
    tutorialMiniJourneyEvent: '',
    nudgeModalData: [],
    outageDismissedScreens: [],
    completedTxnNudgeModalData: [],
    linkingHandled: false,
    sendKasperskyEvents: true,
    trophiesTutorialCount: 0,
    npcTopRankers: null,
    npcSeatedUsers: null,
    isHomeAudioPlayed: false,
    totalPlayersNGE: 0,
    totalPlayersNGECash: 0,
    totalPlayersOGE: 0
  }))
