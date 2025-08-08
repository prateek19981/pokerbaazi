import { flow, types } from 'mobx-state-tree'
import { Api, DATE_FORMAT, Logger, formatDate } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'
import { FOCUSED_TAB_LABEL, PAGE_SIZE, RAF_FILTER_ID, SnackbarDuration, SnackbarStatus, ToasterPriority, WHATSAPP_INSTALLED_STATUS } from '@constants'
import { translate } from '@translate'
import { Linking } from 'react-native'
import { RESULTS } from 'react-native-permissions'

const snackbarOptions = {
  translate: false,
  duration: SnackbarDuration.SHORT,
  priority: ToasterPriority.HIGH
}

const referralViews = (self) => ({
  isModalSeenToday: (): boolean => {
    if (self.modalLastSeenDay === '') return false
    return self.modalLastSeenDay === formatDate(new Date(), DATE_FORMAT.DD_MM_YYYY)
  }

})

const referralActions = (self) => ({
  checkIsWhatsappInstalled: flow(function *() {
    try {
      const url = 'whatsapp://send?text=ABC'
      const supported = yield Linking.canOpenURL(url)
      self.whatsappInstalledStatus = supported ? WHATSAPP_INSTALLED_STATUS.INSTALLED : WHATSAPP_INSTALLED_STATUS.NOT_INSTALLED
    } catch (e) {
      self.whatsappInstalledStatus = WHATSAPP_INSTALLED_STATUS.NOT_INSTALLED
      Logger.log('[RAF]:error checking whatsapp installed status', JSON.stringify(e))
    }
  }),

  updateModalLastSeenDay: (): void => {
    self.modalLastSeenDay = formatDate(new Date(), DATE_FORMAT.DD_MM_YYYY)
  },

  updateReferralCodeData: (data: {
    referralCode: string
    friendsInvited: number
    invitationsLeft: number
    bonusLeft: number
    bonusEarned: number
    bonusBreakup: {
      [key: string]: boolean | string | number
    }
    rafStatus: string
  }): void => {
    if (data) self.referralCode = data
  },

  fetchReferralCode: flow(function *() {
    try {
      const { msg } = yield Api.getReferralCode()
      const { referralCodeData } = msg
      self.updateReferralCodeData(referralCodeData)
      return referralCodeData
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getReferralCodeFailed', sentryLogText: 'getReferralCode' })
    }
  }),

  fetchRefreeReferrerInfo: flow(function *() {
    try {
      const { msg } = yield Api.getRefreeReferrerInfo()
      const { isReferree, isReferrer } = msg || {}

      self.isReferree = isReferree
      self.isReferrer = isReferrer
    } catch (error) {
      self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      Logger.log('[RAF] ~ fetchRefreeReferrerInfo error:', JSON.stringify(error))
    }
  }),

  fetchRefreeReferrerEarning: flow(function *() {
    try {
      const { msg } = yield Api.getRefreeReferrerEarning()
      const { reward, isRewardForReferrer, rafRewardInfo, isDailyReward } = msg || {}
      self.isDailyReward = isDailyReward
      self.homeReward = reward
      self.isRewardForReferrer = isRewardForReferrer
      self.rafRewardInfo = rafRewardInfo
    } catch (error) {
      self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      Logger.log('[RAF] ~ fetchRefreeReferrerEarning error:', JSON.stringify(error))
    }
  }),

  fetchReferredByInfo: flow(function *() {
    try {
      const { msg } = yield Api.getReferredByInfo()
      const { pendingRewards, referrerInfo, lifetimeEarningLimitReached, maxEarningLimit } = msg || {}
      if (pendingRewards) self.pendingRewards = pendingRewards
      if (referrerInfo) self.referrerInfo = referrerInfo
      self.lifetimeEarningLimitReachedReferredBy = lifetimeEarningLimitReached
      self.maxEarningLimitReferredBy = maxEarningLimit
    } catch (error) {
      self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      Logger.log('[RAF] ~ fetchReferredByInfo error:', JSON.stringify(error))
    }
  }),
  setSelectedFilter: (filter: RAF_FILTER_ID): void => {
    self.selectedFilter = filter
  },

  updateWeeklyActiveList: (
    payload: { page_number: number },
    data: { referralList: ObjectType[]; expiredReferralList: ObjectType[]; hasNext: boolean }
  ): void => {
    const { referralList, expiredReferralList, hasNext } = data
    self.weeklyActiveReferralList = [...self.weeklyActiveReferralList, ...referralList, ...expiredReferralList]
    self.currentPageActive = payload?.page_number
    self.hasNextActive = hasNext
    Boolean(self.weeklyActiveReferralList.length === 0 || self.weeklyActiveReferralList[0]?.isExpired) &&
      self.setSelectedFilter(RAF_FILTER_ID.INACTIVE)
  },

  updateWeeklyInactiveList: (payload: { page_number: number }, data: { referralList: ObjectType[]; expiredReferralList: ObjectType[]; hasNext: boolean }): void => {
    const { referralList, expiredReferralList, hasNext } = data
    self.weeklyInactiveReferralList = [...self.weeklyInactiveReferralList, ...referralList, ...expiredReferralList]
    self.currentPageInactive = payload?.page_number
    self.hasNextInactive = hasNext
    Boolean(self.weeklyInactiveReferralList.length === 0 || self.weeklyInactiveReferralList[0]?.isExpired) &&
      self.setSelectedFilter(RAF_FILTER_ID.ACTIVE)
  },

  fetchWeeklyReferrals: flow(function *(payload: { weekly_active: boolean; page_number: number; page_size: number }) {
    try {
      Logger.log('[RAF]', 'fetchWeeklyReferrals payload', JSON.stringify(payload))
      payload.page_size = PAGE_SIZE
      const { msg } = yield Api.getWeeklyReferrals(payload)
      const { totalActiveReferrals, totalExpiredReferrals } = msg || {}

      self.totalActiveReferrals = totalActiveReferrals
      self.totalExpiredReferrals = totalExpiredReferrals
      if (payload.weekly_active) {
        self.updateWeeklyActiveList(payload, msg)
      } else {
        self.updateWeeklyInactiveList(payload, msg)
      }
    } catch (error) {
      self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      Logger.log('[RAF] ~ fetchWeeklyReferrals:', JSON.stringify(error))
    }
  }),

  fetchWeeklyRewardSlab: flow(function *() {
    try {
      const { msg } = yield Api.getWeeklyRewardSlab()
      const { totalRewardLimit, rewardBanner, rewardSlabs } = msg || {}
      self.blockedMessage = null
      self.blockedMessageCode = null
      self.totalRewardLimit = totalRewardLimit
      self.rewardBanner = rewardBanner
      self.rewardSlabs = rewardSlabs
    } catch (error: any) {
      if (error?.code === 'RAEO000002') {
        self.blockedMessage = translate('referAndEarn.emptyScreenRAFAffiliate')
        self.blockedMessageCode = error?.code
      } else if (error?.code === 'RAEO000003') {
        self.blockedMessage = translate('referAndEarn.emptyScreenRAFMinimumCriteria')
        self.blockedMessageCode = error?.code
      } else {
        self.blockedMessage = null
        self.blockedMessageCode = null
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      }
      self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      Logger.log('[RAF] ~ fetchWeeklyRewardSlab:', JSON.stringify(error))
    }
  }),

  fetchWeeklyRewardSlabTarget: flow(function *() {
    try {
      const { msg } = yield Api.getWeeklyRewardSlabTarget()
      const {
        totalEarnings,
        weeklyTotalEarnings,
        currentReward,
        targetReward,
        bonusPercent,
        lifetimeEarningLimitReached,
        maxEarningLimit
      } = msg || {}
      self.totalEarnings = totalEarnings
      self.weeklyTotalEarnings = weeklyTotalEarnings
      self.currentReward = currentReward
      self.targetReward = targetReward
      self.blockedMessage = null
      self.blockedMessageCode = null
      self.bonusPercent = bonusPercent
      self.lifetimeEarningLimitReached = lifetimeEarningLimitReached
      self.maxEarningLimit = maxEarningLimit
    } catch (error: any) {
      if (error?.code === 'RAEO000002') {
        self.blockedMessage = translate('referAndEarn.emptyScreenRAFAffiliate')
        self.blockedMessageCode = error?.code
      } else if (error?.code === 'RAEO000003') {
        self.blockedMessage = translate('referAndEarn.emptyScreenRAFMinimumCriteria')
        self.blockedMessageCode = error?.code
      } else {
        self.blockedMessage = null
        self.blockedMessageCode = null
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error?.message || '' }, snackbarOptions)
      }
      Logger.log('[RAF] ~ fetchWeeklyRewardSlabTarget:', JSON.stringify(error))
    }
  }),

  updateFocusedRAFTab: (tabLabel: FOCUSED_TAB_LABEL | ''): void => {
    Logger.log('[RAF] : tab changed ', tabLabel)
    self.rafFocusedTab = tabLabel
  },

  /** reset entire store  */
  clearStore: (): void =>  {
    self.referralCode = {}

    self.isBlocked = false
    self.isReferree = false
    self.isReferrer = false

    self.homeReward = 0
    self.isRewardForReferrer = false
    self.rafRewardInfo = null
    self.isDailyReward = false

    self.pendingRewards = null
    self.referrerInfo = null
    self.lifetimeEarningLimitReachedReferredBy = false
    self.maxEarningLimitReferredBy = null

    self.totalActiveReferrals = 0
    self.weeklyActiveReferralList = []
    self.weeklyInactiveReferralList = []
    self.currentPageActive = 1
    self.currentPageInactive = 1
    self.hasNextActive = false
    self.hasNextInactive = false

    self.totalRewardLimit = 0
    self.rewardBanner = null
    self.rewardSlabs = []

    self.totalEarnings = 0
    self.weeklyTotalEarnings = 0
    self.currentReward = null
    self.targetReward = null
    self.blockedMessage = null
    self.blockedMessageCode = null
    self.bonusPercent = 0
    self.lifetimeEarningLimitReached = false
    self.maxEarningLimit = null

    self.rafFocusedTab = ''
    self.modalLastSeenDay = ''
    self.selectedFilter = RAF_FILTER_ID.ACTIVE
    self.showNoReferralOnHome = false
    self.whatsappInstalledStatus = WHATSAPP_INSTALLED_STATUS.NOT_CHECKED
    self.nextDisplayDateContactPermission = Date.now()
    self.permissionGranted = false
  },

  /** clear data of active and inactive referral list. */
  clearListData: (): void  => {
    self.totalActiveReferrals = 0
    self.totalExpiredReferrals = 0
    self.weeklyActiveReferralList = []
    self.weeklyInactiveReferralList = []
    self.currentPageActive = 1
    self.currentPageInactive = 1
    self.hasNextActive = false
    self.hasNextInactive = false
    self.selectedFilter = RAF_FILTER_ID.ACTIVE
  },

  /** clear list on filter change */
  clearWeeklyInactiveList: (): void => {
    if (self.weeklyInactiveReferralList.length) {
      self.weeklyInactiveReferralList = []
      self.currentPageInactive = 1
      self.hasNextInactive = false
    }
  },

  /** clear list on filter change */
  clearWeeklyActiveList: (): void => {
    if (self.weeklyActiveReferralList.length) {
      self.weeklyActiveReferralList = []
      self.currentPageActive = 1
      self.hasNextActive = false
    }
  },

  clearRefreeReferrerEarning: function (): void {
    self.homeReward = 0
    self.isRewardForReferrer = false
  },

  setShowNoReferralOnHome: function (value: boolean): void {
    self.showNoReferralOnHome = value
  },

  setPermissionAskedOnce: function (value: boolean): void {
    self.permissionAskedOnce = value
  },

  setPermissionSheetShownEarlier: function (value: boolean): void {
    self.permissionSheetShownEarlier = value
  },

  setLastSessionPermissionStatus: function (value: string): void {
    self.lastSessionPermissionStatus = value
  }
})

export const ReferralModel = types
  .model('ReferralStore', {})
  .extend(withRootStore)
  .actions(referralActions)
  .views(referralViews)
  .volatile(() => ({
    referralCode: {},

    // referee / referrer info
    isReferree: false,
    isReferrer: false,
    isBlocked: false,

    // referee / referrer earning
    homeReward: 0,
    isRewardForReferrer: false,
    rafRewardInfo: null,
    isDailyReward: false,

    // referrer by info
    pendingRewards: null,
    referrerInfo: null,
    lifetimeEarningLimitReachedReferredBy: false,
    maxEarningLimitReferredBy: null,

    // listing of referrals
    totalActiveReferrals: 0,
    totalExpiredReferrals: 0,
    weeklyActiveReferralList: [],
    weeklyInactiveReferralList: [],
    currentPageActive: 1,
    currentPageInactive: 1,
    hasNextActive: false,
    hasNextInactive: false,

    // reward info no referral
    totalRewardLimit: 0,
    rewardBanner: null as ({ value: number } | null),
    rewardSlabs: [],

    // reward target info with referral
    totalEarnings: 0,
    weeklyTotalEarnings: 0,
    currentReward: null,
    targetReward: null,
    blockedMessage: '',
    blockedMessageCode: '',
    bonusPercent: 0,
    lifetimeEarningLimitReached: false,
    maxEarningLimit: null,

    // others
    rafFocusedTab: '',
    selectedFilter: RAF_FILTER_ID.ACTIVE,
    showNoReferralOnHome: false,
    whatsappInstalledStatus: WHATSAPP_INSTALLED_STATUS.NOT_CHECKED
  }))
  .props({
    modalLastSeenDay: '',
    permissionAskedOnce: false,
    permissionSheetShownEarlier: false,
    lastSessionPermissionStatus: RESULTS.DENIED
  })
