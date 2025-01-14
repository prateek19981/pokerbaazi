import { flow, types } from 'mobx-state-tree'
import {
  TRACK_EVENTS,
  trackEventCleverTap,
  saveImageToDevice,
  validateImageExists,
  getImageInBase64,
  Logger
} from '@utils'
import { Api, DATE_FORMAT, formatDate } from '@services'
import { withRootStore } from '../extensions/with-root-store'
import { StoreRef } from '../root-store/init-store'

const pokerShuffledActions = (self) => ({
  fetchUserShuffledData: flow(function *() {
    try {

      const forceFetchDate = formatDate(new Date(self.rootStore?.AppStaticConfigStore?.shuffledConfig?.forceFetchDate), DATE_FORMAT.YYYY_MM_DD)
      const lastFetchedDate = self.lastDataFetchDate
      const shouldForceFetchData = lastFetchedDate < forceFetchDate  // force fetch date will be same as shuffled launch date at release.

      if (shouldForceFetchData || !self.isShuffledDataAvailable) {
        const uuid = self.rootStore?.UserStore?.personalInformation?.uuid
        Logger.log('[shuffled]: fetching shuffled data:', JSON.stringify({uuid, lastFetchedDate, forceFetchDate, shouldForceFetchData}))
        const apiResp = yield Api.getPokerShuffleData(uuid)
        self.dataLoaded = true
        if (apiResp.kind === 'ok' && !!apiResp.msg) {
          self.lastDataFetchDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
          Boolean(Object.keys(apiResp?.msg)?.length) && trackEventCleverTap(TRACK_EVENTS.SHUFFLED_ASSIGNED, StoreRef?.store?.AuthStore)
          self.userShuffledData = Object.assign({}, apiResp.msg)
        } else {
          Logger.log('[shuffled]: Failed to fetch poker shuffle data:', apiResp)
        }
      } else {
        Logger.log('[shuffled]: Skipped data Api call:')
        Logger.log(JSON.stringify({
          forceFetchDate,
          lastFetchedDate,
          isShuffledDataAvailable: self.isShuffledDataAvailable,
          apiCalled: (shouldForceFetchData || !self.isShuffledDataAvailable)
        }))
      }

    } catch (error) {
      Logger.log('[shuffled]: Error fetching poker shuffle data:', error)
    }
  }),

  fetchAvatarData: flow(function *() {
    try {
      const forceFetchShuffledAvatarDate = formatDate(
        new Date(self.rootStore?.AppStaticConfigStore?.shuffledConfig?.forceFetchShuffledAvatarDate),
        DATE_FORMAT.YYYY_MM_DD
      )
      const lastShuffledAvatarFetchDate = self.lastShuffledAvatarFetchDate
      const shouldForceFetchData = lastShuffledAvatarFetchDate < forceFetchShuffledAvatarDate

      const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
      const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
      const isCurrentDateAfterBadgesExpiryDate = currentDateStr > formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.YYYY_MM_DD)

      if (!isCurrentDateAfterBadgesExpiryDate && ( shouldForceFetchData || !self.isShuffledAvatarDataAvailable)) {
        const {kind, msg} = yield Api.getShuffledAvatars()
        if (kind === 'ok') {
          const shuffledAvatars = msg.listOfBadges
          self.shuffledAvatars = shuffledAvatars
          if (shuffledAvatars?.length > 0) {
            trackEventCleverTap(TRACK_EVENTS.SHUFFLED_BADGES_ASSIGNED, StoreRef?.store?.AuthStore, {
              badgesString: JSON.stringify(shuffledAvatars),
              badges: shuffledAvatars,
              numberOfBadges: shuffledAvatars?.length
            })
          }
          self.lastShuffledAvatarFetchDate = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD)
        } else {
          Logger.log('[shuffled]: Failed to fetch avatar data:', JSON.stringify({ kind, msg }))
        }
      } else {
        Logger.log('[shuffled]: Skipped avatar data Api call:')
        Logger.log(JSON.stringify({
          isCurrentDateAfterBadgesExpiryDate,
          forceFetchShuffledAvatarDate,
          lastShuffledAvatarFetchDate,
          isShuffledAvatarDataAvailable: self.isShuffledAvatarDataAvailable,
          apiCalled: (shouldForceFetchData || !self.isShuffledAvatarDataAvailable)
        }))
      }
    } catch (error) {
      Logger.log('[shuffled]: Error fetching avatar data:', error)
    }
  }),

  updateSavedFrames: (frameKey: string, path: string): void => {
    const savedFrames = { ...self.savedFrames }
    // Check if savedFrames[frameKey] exists if not, initialize it as an empty object
    if (!savedFrames[frameKey]) {
      savedFrames[frameKey] = {} // Initialize the frameKey as an empty object if undefined
    }

    // Safely assign devicePath
    savedFrames[frameKey].devicePath = path

    // Assign the modified savedFrames back to self.savedFrames
    self.savedFrames = Object.assign({}, savedFrames)
  },

  saveFrameToUserDevice: flow(function *(frameKey: string, frameBase64: string, onSavedSuccessfully: () => void) {
    try {
      const frameDevicePath = yield saveImageToDevice(frameKey, frameBase64)
      // need to create a new modal and trigger the UI from here with yield? find solution to this.
      // for ios if denied from setting , its denied forever.
      if (frameDevicePath) {
        self.updateSavedFrames(frameKey, frameDevicePath)
        onSavedSuccessfully()
      }
      // handle not save condition.

    } catch (e) {
      Logger.log('[shuffled]: error in store saveFrameToUserDevice', e)
    }
  }),

  validateSavedFramesImages: flow(function *() {
    try {
      const prevFrameData = { ...self.savedFrames }
      const prevFrameDataKeys = Object.keys(prevFrameData)
      // guard clause
      if (!prevFrameDataKeys.length) return null

      for (const frameKey of prevFrameDataKeys) {
        const exists = yield validateImageExists(prevFrameData[frameKey]?.devicePath)
        if (!exists) {
          delete prevFrameData[frameKey]
        }
      }
      self.savedFrames = Object.assign({}, prevFrameData)
      return null
    } catch (e) {
      Logger.log('[shuffled] validateSavedFramesImages error: ', e)
      return null
    }
  }),

  getBase64ForSelectedFrames: flow(function *(frames: { key: string; sourceUri: string; isSelected: boolean }[]){
    const base64DataForSelectedFrames: string[] = []

    for (const item of frames) {
      if (item.isSelected) {
        const base64Image = yield getImageInBase64(item.sourceUri)
        base64Image && base64DataForSelectedFrames.push(`data:image/jpeg;base64,${base64Image}`)
      }
    }

    return base64DataForSelectedFrames
  }),

  shouldShowShuffledIngressModal: () => {

    self.ingressSeenCount = self.rootStore.AppStateStore.fsUserData.shuffledIngressSeenCount ?? 0
    const { homeScreenFocused } = self.rootStore.AppStateStore
    const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
    const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) // Current date-time
    const ingressModalLastShownDateStr = self.ingressSeenDateTime
    const sixHoursAgoStr = formatDate(
      new Date(Date.now() - 6 * 60 * 60 * 1000), // Calculate 6 hours ago
      DATE_FORMAT.YYYY_MM_DD_HH_mm_ss
    )
    const isCurrentDateAfterShuffledLaunchDate = currentDateStr >= formatDate(shuffledConfig.shuffledStartDate, DATE_FORMAT.YYYY_MM_DD)
    const isShuffledFeatureEnabled = shuffledConfig.enabled
    const isShuffledDataAvailable = self.isShuffledDataAvailable
    const isCurrentDateUptoIngressMaxVisibility = currentDateStr <= formatDate(shuffledConfig.shuffledIngressVisiblilityConfig?.maxShowDate, DATE_FORMAT.YYYY_MM_DD)
    const isIngressModalShownCountWithinLimit = self.ingressSeenCount < shuffledConfig.shuffledIngressVisiblilityConfig?.maxShowCount
    const isSixHoursPassedAfterIngressModalLastShown = ingressModalLastShownDateStr < sixHoursAgoStr
    const isIngressSeenOnceButShuffledNotSeen = self.ingressSeenCount < 1 || !self.isShuffledWatchedOnce
    const isCurrentDateBeforeBadgesExpiryDate = currentDateStr < formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.YYYY_MM_DD)

    Logger.log(`[shuffled]: shouldShowShuffledIngressModal: ${JSON.stringify({
      homeScreenFocused,
      isCurrentDateAfterShuffledLaunchDate,
      isShuffledFeatureEnabled,
      isShuffledDataAvailable,
      isCurrentDateUptoIngressMaxVisibility,
      isIngressModalShownCountWithinLimit,
      isSixHoursPassedAfterIngressModalLastShown,
      isIngressSeenOnceButShuffledNotSeen,
      isCurrentDateBeforeBadgesExpiryDate
    })}`)
    const isShuffledIngressVisible = homeScreenFocused &&
        isCurrentDateAfterShuffledLaunchDate &&
        isShuffledFeatureEnabled &&
        isShuffledDataAvailable &&
        isCurrentDateUptoIngressMaxVisibility &&
        isIngressModalShownCountWithinLimit &&
        isSixHoursPassedAfterIngressModalLastShown &&
        isIngressSeenOnceButShuffledNotSeen &&
        isCurrentDateBeforeBadgesExpiryDate &&
        !(self.rootStore.AppStateStore.fsUserData?.wptWinnerModalSeenCount < self.rootStore.AppStaticConfigStore.wptTournamentWinnersConfig.wptWinnerModalVisibilityConfig.maxShowCount)

    if (isShuffledIngressVisible) {
      self.toggleIngressModalVisible(true)
      self.ingressSeenCount = self.ingressSeenCount + 1
      self.rootStore.AppStateStore.updateUserFireStoreData({ shuffledIngressSeenCount: self.ingressSeenCount })
      self.ingressSeenDateTime = currentDateStr

    } else {
      self.toggleIngressModalVisible(false)
    }
  },

  shouldShowAddedAvatarsModal: () => {
    self.shuffledBadgeSeenCount = self.rootStore.AppStateStore.fsUserData.shuffledBadgeSeenCount ?? 0
    const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
    const { homeScreenFocused } = self.rootStore.AppStateStore

    // Current date and six hours ago
    const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
    const shuffledBadgeLastSeenDateStr = self.shuffledBadgeSeenDateTime
    const sixHoursAgoStr = formatDate(
      new Date(Date.now() - 6 * 60 * 60 * 1000), // Calculate 6 hours ago
      DATE_FORMAT.YYYY_MM_DD_HH_mm_ss
    )

    // Conditions
    const isShuffledBadgeDataAvailable = self.shuffledAvatars.length > 0
    const isShuffledFeatureEnabled = shuffledConfig.enabled
    const isShuffledSeenAtleastOnceOrSeenIngressTwice = (self.isShuffledWatchedOnce ||  self.ingressSeenCount >= 2)
    const isShuffledBadgeModalShownLessThanTwice = self.shuffledBadgeSeenCount < 2
    const isSixHoursPassedAfterShuffledBadgeModalSeen =  shuffledBadgeLastSeenDateStr < sixHoursAgoStr
    const isOnceToggledShuffledAvatar = !self.hasUserSwitchedToShuffedAvatarOnce
    const isCurrentDateBeforeBadgesExpiryDate = currentDateStr < formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.YYYY_MM_DD)

    Logger.log(`[shuffled]: shouldShowAddedAvatarsModal: ${JSON.stringify({
      homeScreenFocused,
      isShuffledBadgeDataAvailable,
      isShuffledFeatureEnabled,
      isShuffledSeenAtleastOnceOrSeenIngressTwice,
      isShuffledBadgeModalShownLessThanTwice,
      isSixHoursPassedAfterShuffledBadgeModalSeen,
      isOnceToggledShuffledAvatar,
      isCurrentDateBeforeBadgesExpiryDate,
    })}`)

    const isShuffledBadgeAvatarModalVisible = homeScreenFocused
      && isShuffledBadgeDataAvailable
      && isShuffledFeatureEnabled
      && isShuffledSeenAtleastOnceOrSeenIngressTwice
      && isShuffledBadgeModalShownLessThanTwice
      && isSixHoursPassedAfterShuffledBadgeModalSeen
      && isOnceToggledShuffledAvatar
      && isCurrentDateBeforeBadgesExpiryDate

    if (isShuffledBadgeAvatarModalVisible) {
      self.toggleAvatarBadgeChangeSheetVisibility(true)
      self.shuffledBadgeSeenCount = self.shuffledBadgeSeenCount + 1
      self.rootStore.AppStateStore.updateUserFireStoreData({ shuffledBadgeSeenCount: self.shuffledBadgeSeenCount })
      self.shuffledBadgeSeenDateTime = currentDateStr
    } else {
      self.toggleAvatarBadgeChangeSheetVisibility(false)
    }
  },

  getBadgeTitle: (avatarId: string): string | null => {
    const { enabled, avatarBadgeMapping } = self.rootStore.AppStaticConfigStore?.shuffledConfig ?? {}
    if (enabled && avatarBadgeMapping?.[avatarId]) {
      return avatarBadgeMapping[avatarId]
    }
    return null
  },

  switchToShuffledAvatarTooltipShown: (): void => {
    self.switchToShuffledAvatarTooltipSeenTime = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
    self.switchToShuffledAvatarTooltipSeenCount = self.switchToShuffledAvatarTooltipSeenCount + 1
    self.rootStore.AppStateStore.updateUserFireStoreData({ switchToShuffledAvatarTooltipSeenCount: self.switchToShuffledAvatarTooltipSeenCount })
  },

  shouldShowSwitchToShuffledAvatarTooltip: (): boolean => {
    self.switchToShuffledAvatarTooltipSeenCount =  self.rootStore.AppStateStore.fsUserData.switchToShuffledAvatarTooltipSeenCount ?? 0
    const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
    if (
      shuffledConfig?.enabled &&
      self.shuffledAvatars.length > 0 &&
      self.isShuffledWatchedOnce &&
      self.switchToShuffledAvatarTooltipSeenCount < 2 &&
      !self.hasUserSwitchedToShuffedAvatarOnce &&
      !self.shuffledAvatars?.includes(self.rootStore.AuthStore?.avatarId)
    ) {
      const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
      const sixHoursAgoStr = formatDate(
        new Date(Date.now() - 6 * 60 * 60 * 1000), // Calculate 6 hours ago
        DATE_FORMAT.YYYY_MM_DD_HH_mm_ss
      )
      if (self.switchToShuffledAvatarTooltipSeenTime < sixHoursAgoStr && currentDateStr < shuffledConfig?.badgeExpiryDate) {
        return true
      }
    }
    return false
  },

  shouldShowShuffledAvatarNameToOpponent: (): boolean => {
    if (self.rootStore.AppStaticConfigStore?.shuffledConfig?.enabled && !self.isOpponentHasViewedMsg) {
      return true
    }
    return false
  },

  updateOpponentHasViewedMsg: (): void => {
    self.isOpponentHasViewedMsg = true
  },

  shouldShowShuffledBadgeExpiredModal: () => {
    self.shuffledExpiryBadgeCount = self.rootStore.AppStateStore.fsUserData.shuffledExpiryBadgeCount ?? 0
    const { homeScreenFocused } = self.rootStore.AppStateStore
    const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
    const avatarId = self.rootStore.AuthStore?.avatarId
    const selectedShuffledAvatarId = self.selectedShuffledAvatarId

    // Current date and six hours ago
    const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
    // Conditions
    const isNonShuffledCurrentAvatar = (avatarId < 1001 || avatarId > 1010) && avatarId !== Number(self.selectedShuffledAvatarId)
    const isCurrentDateAfterBadgesExpiryDate = currentDateStr > formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.YYYY_MM_DD)
    const isExpiryBadgeModalNotSeen = self.shuffledExpiryBadgeCount < 1
    Logger.log(`[shuffled]: shouldShowShuffledBadgeExpiredModal: ${JSON.stringify({
      homeScreenFocused,
      isNonShuffledCurrentAvatar,
      selectedShuffledAvatarId,
      isCurrentDateAfterBadgesExpiryDate,
      isExpiryBadgeModalNotSeen
    })}`)

    const isShuffledBadgeExpiredModalVisible = homeScreenFocused
      && isNonShuffledCurrentAvatar
      && selectedShuffledAvatarId
      && isCurrentDateAfterBadgesExpiryDate
      && isExpiryBadgeModalNotSeen

    if (isShuffledBadgeExpiredModalVisible) {
      self.toggleAvatarBadgeExpirySheetVisbility(true)
      self.shuffledExpiryBadgeCount = self.shuffledExpiryBadgeCount + 1
      self.rootStore.AppStateStore.updateUserFireStoreData({ shuffledExpiryBadgeCount: self.shuffledExpiryBadgeCount })
    } else {
      self.toggleAvatarBadgeExpirySheetVisbility(false)
    }
  },

  checkAndClearShuffledAvatars: (): void => {
    const shuffledConfig = self.rootStore.AppStaticConfigStore?.shuffledConfig
    const currentDateStr = formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
    const isCurrentDateAfterBadgesExpiryDate = currentDateStr > formatDate(shuffledConfig.badgeExpiryDate, DATE_FORMAT.YYYY_MM_DD)
    if (isCurrentDateAfterBadgesExpiryDate) {
      self.clearUserShuffledAvatars()
    }
  },

  updateActiveFrameKey: (frameKey: string): void => {
    self.activeFrameKey = frameKey
  },
  updateActiveFrameIndex: (index: number): void => {
    self.activeFrameIndex = index
  },
  updateIsShuffledWatchedOnce: (flag: boolean): void => {
    self.isShuffledWatchedOnce = flag === undefined ? !self.isShuffledWatchedOnce : flag
  },
  updateIsShuffledCompletedOnce: (flag: boolean): void => {
    self.isShuffledCompletedOnce = flag === undefined ? !self.isShuffledCompletedOnce : flag
  },
  updateHasUserSwitchedToShuffedAvatarOnce: (flag: boolean): void => {
    self.hasUserSwitchedToShuffedAvatarOnce = flag
  },
  toggleShowShuffled: (flag?: boolean): void => {
    self.isShuffledVisible = flag === undefined ? !self.isShuffledVisible : flag
  },

  toggleIngressModalVisible: (flag?: boolean): void => { // shuffled ingress modal visiblility
    self.ingressModalVisible = flag === undefined ? !self.ingressModalVisible : flag
  },

  toggleAvatarBadgeChangeSheetVisibility: (flag?: boolean): void => {// badge change modal visiblility
    self.isAvatarBadgeChangeSheetVisible = flag === undefined ? !self.isAvatarBadgeChangeSheetVisible : flag
  },

  setSelectedShuffledAvatarId: (id: string): void => {
    self.selectedShuffledAvatarId = id
  },

  toggleAvatarBadgeExpirySheetVisbility: (flag?: boolean): void => { // badge expiry modal visiblility
    self.isAvatarBadgeExpirySheetVisible = flag === undefined ? !self.isAvatarBadgeExpirySheetVisible : flag
  },

  // reseting.
  clearUserShuffledData: (): void => {
    self.userShuffledData = Object.assign({}, {})
    self.shuffledAvatars = []
    self.savedFrames =  Object.assign({}, {})
  },

  clearUserShuffledAvatars: (): void  => {
    self.shuffledAvatars = []
  },

  resetStore: (): void => {
    self.clearUserShuffledData()
    self.completedShuffled = false
    self.isShuffledFromStartEnabled = true
    self.selectedShuffledAvatarId = ''
    self.isShuffledWatchedOnce = false
    self.isShuffledCompletedOnce = false
    self.lastDataFetchDate = ''
    self.ingressSeenCount = 0
    self.ingressSeenDateTime = ''
    self.shuffledBadgeSeenDateTime = ''
    self.shuffledBadgeSeenCount = 0
    self.hasUserSwitchedToShuffedAvatarOnce = false
    self.shuffledExpiryBadgeCount = 0
    self.isOpponentHasViewedMsg = false
    self.switchToShuffledAvatarTooltipSeenTime = ''
    self.switchToShuffledAvatarTooltipSeenCount = 0
    self.activeFrameKey = ''
    self.activeFrameIndex = 0
    self.ingressModalVisible = false
    self.isShuffledVisible = false
    self.isAvatarBadgeExpirySheetVisible = false
    self.isAvatarBadgeChangeSheetVisible = false
    self.dataLoaded = false
  }
})

const pokerShuffledViews = (self) => ({
  get isActiveFrameSaved(): boolean {
    const isFrameSaved = Boolean(self.savedFrames?.[self.activeFrameKey]?.devicePath)
    return isFrameSaved
  },

  get hasSavedFrames(): boolean {
    return Boolean(Object.keys(self.savedFrames).length)
  },

  get isShuffledDataAvailable(): boolean {
    return Boolean(Object.keys(self.userShuffledData)?.length)
  },

  get isShuffledAvatarDataAvailable(): boolean {
    return Boolean(self.shuffledAvatars?.length)
  }
})

export const PokerShuffledModel = types
  .model('PokerShuffledStore', {
    userShuffledData: types.frozen({}),
    savedFrames: types.frozen({}),
    shuffledAvatars: types.optional(types.array(types.number), []),
    isShuffledWatchedOnce: false, // toggled at first visit exit.
    isShuffledCompletedOnce: false, // toggled at completed shuffled.
    selectedShuffledAvatarId: types.optional(types.string, ''),

    dataLoaded: false,
    lastDataFetchDate: '',
    ingressSeenCount: 0,
    ingressSeenDateTime: '', // previously ingressSeenDate  YYYY_MM_DD_HH_mm_ss

    lastShuffledAvatarFetchDate: '',
    shuffledBadgeSeenDateTime: '', // YYYY_MM_DD_HH_mm_ss
    shuffledBadgeSeenCount: 0, // YYYY_MM_DD_HH_mm_ss
    hasUserSwitchedToShuffedAvatarOnce: false, // TODO: toggle this at userstore
    shuffledExpiryBadgeCount: 0,

    isOpponentHasViewedMsg: false,
    switchToShuffledAvatarTooltipSeenTime: '', // YYYY_MM_DD_HH_mm_ss
    switchToShuffledAvatarTooltipSeenCount: 0
  })
  .extend(withRootStore)
  .actions(pokerShuffledActions)
  .views(pokerShuffledViews)
  .volatile(() => ({
    activeFrameKey: '',
    activeFrameIndex: 0,

    ingressModalVisible: false, // shuffled ingress modal
    isShuffledVisible: false, // poker shufffled modal
    isAvatarBadgeExpirySheetVisible: false,
    isAvatarBadgeChangeSheetVisible: false
  }))

export default PokerShuffledModel