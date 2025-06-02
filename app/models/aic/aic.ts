import { ACTION_HISTORY_FILTERS_DEFAULT_STATE, AICActionHistoryConfig, AicBenefitsModalType, AicPackageType, APP_ICONS, AppIconType, SNACKBAR_STATUS } from '@constants'
import { Api, DATE_FORMAT, formatDate, Logger, RNChangeIconService } from '@services'
import { Device, getDifferenceInDays } from '@utils'
import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'

export interface IAICMemberData {
  aicActiveMember: boolean
  membershipExpiryDate: string
  isPowerActive: boolean
  powerUpEndTime: string
  powerUpStartTime?: string

  aicMember?: boolean
  powerUpUsedCount?: number
  totalPowerUpCount?: number
  totalBenefits?: number
  lastMonthBenefits?: number

  // Below are used for game table animations and UI
  borderColor?: string
  backgroundColor?: string
  isTourney?: boolean
  showPowerUpAnimation?: boolean
  powerUpAnimationEnded?: boolean
  isOpponent?: boolean
}

export interface IAICMultipleMemberData {
  [userId: string]: IAICMemberData
}

const aicActions = (self) => ({
  getAppIcon: flow(function* () {
    const appIconName = !self.appIconName ? yield RNChangeIconService.getAppIcon() : self.appIconName
    self.appIconName = appIconName
    return appIconName
  }),

  changeAppIcon: flow(function* (icon: AppIconType) {
    const res = yield RNChangeIconService.changeAppIcon(icon)
    if (res) self.appIconName = icon[Device.isAndroid ? 'ANDROID' : 'IOS']
  }),

  checkAppIcon: flow(function* () {
    const appIconName = yield self.getAppIcon()

    const isAicIcon = appIconName === APP_ICONS.AIC[Device.isAndroid ? 'ANDROID' : 'IOS']
    if (!self.aicMemberData?.aicActiveMember && isAicIcon) self.changeAppIcon(APP_ICONS.DEFAULT)
    else if (self.aicMemberData?.aicActiveMember && !isAicIcon) self.setShowAppIconChangeCard(true)
  }),

  postAicInviteData: flow(function* (inviteUser: string) {
    try {
      const params = { refer_to: inviteUser }
      const { msg } = yield Api.postAicInvite(params)
      self.inviteResponse = msg
      return msg
    } catch (error) {
      self.inviteErrorMessage = self.rootStore.AppStaticConfigStore.getErrorText(error)
      Logger.log(`Post aic users: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
    }
  }),

  postAicPowerUp: flow(function* () {
    try {
      const data = yield Api.postAicPowerUp()
      if (data.msg) {
        const { totalPowerUpCount, powerUpUsedCount, isPowerActive, powerUpEndTime } = data.msg
        self.aicMemberData = {
          ...self.aicMemberData,
          totalPowerUpCount,
          powerUpUsedCount,
          isPowerActive,
          powerUpEndTime
        }
      }
      return data?.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'postAicPowerUpFailed', sentryLogText: 'postAicPowerUp' })
      Logger.log(`AICModel::postAicPowerUp - ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
    }
  }),

  postAicSubscribe: flow(function* (packageId: number, settingId: number) {
    try {
      const params = { package_id: packageId, setting_id: settingId }
      const { msg } = yield Api.postAicSubscribe(params)
      return msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'postAicInviteData', sentryLogText: 'postAicInviteData' })
      Logger.log(`Post aic subscribe: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      return ''
    }
  }),

  fetchActionHistory: flow(function* (transactionType: string, offset = 0) {
    const curTime = Date.now()
    self.latestApiCallTime = curTime

    const transactionConfig = AICActionHistoryConfig[transactionType]

    if (offset) {
      self.offset[transactionType] = self.offset[transactionType] + offset
    } else {
      self.offset[transactionType] = offset
    }

    self.apiError = false

    const filterValuesRequest = {
      order_column: self.filterValues.orderColumn,
      order_type: self.filterValues.orderType,
      from_date: self.filterValues.fromDate ? formatDate(self.filterValues.fromDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : null,
      to_date: self.filterValues.toDate ? formatDate(self.filterValues.toDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : null
    }

    const params = {
      offset: self.offset[transactionType],
      limit: 20,
      type: transactionConfig.requestType,
      ...filterValuesRequest
    }

    try {
      const { msg } = yield Api.getAicActionHistory(params)
      if (curTime !== self.latestApiCallTime) {
        return
      }
      const list = msg?.list
      self.updateTransactionData(transactionType, list || [])
      self.updateTotalPages(transactionType, !list.length ? self.aicTransactions.length : msg?.totalRecords || 0)
    } catch (error) {
      self.apiError = true
      self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getWalletTransaction' })
    }
  }),

  getAicBenefits: flow(function* () {
    try {
      const data = yield Api.getAicBenefits()
      return data.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAicBenefitsFailed', sentryLogText: 'getAicBenefits' })
    }
  }),

  getAicCardDetails: flow(function* () {
    try {
      const data = yield Api.getAicCardDetails()
      return data.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAicCardDetailsFailed', sentryLogText: 'getAicCardDetails' })
    }
  }),

  fetchUserAICData: flow(function* (userIds: number[], isTourney?: boolean) {
    try {
      if (!userIds?.length) {
        return undefined
      }
      const data = yield Api.getAicMemberDetails({
        winner_id: userIds,
        table_type: isTourney ? 'tour' : 'cash'
      })
      userIds.forEach(userId => {
        self.otherAicMemberData[userId] = data?.msg?.[userId]
      })
      return data?.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'fetchUserAICData', sentryLogText: 'fetchUserAICData' })
    }
    return undefined
  }),

  getAicDiscountedTickets: flow(function* () {
    try {
      const data = yield Api.getAicDiscountedTickets()
      return data.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    }
  }),

  updateOtherAicMemberData: function (mData): void {
    const { userId, aicActiveMember, aicExpiryDate, powerUpActive, powerUpExpiryTime } = mData

    const membershipExpired = new Date(self.otherAicMemberData[userId]?.membershipExpiryDate).getTime() < Date.now()
    const powerUpEnded = new Date(self.otherAicMemberData[userId]?.powerUpEndTime).getTime() < Date.now()

    if (!self.otherAicMemberData[userId] || membershipExpired || powerUpEnded) {
      self.otherAicMemberData[userId] = {
        aicActiveMember:
          aicActiveMember !== undefined ? aicActiveMember && !membershipExpired : self.otherAicMemberData?.[userId]?.aicActiveMember,
        membershipExpiryDate: aicExpiryDate ?? self.otherAicMemberData?.[userId]?.membershipExpiryDate,
        isPowerActive: powerUpActive !== undefined ? powerUpActive && !powerUpEnded : self.otherAicMemberData?.[userId]?.isPowerActive,
        powerUpEndTime: powerUpExpiryTime ?? self.otherAicMemberData?.[userId]?.powerUpEndTime
      }
    }
  },

  getAicPackageList: flow(function* (isAicMembershipAdded = false) {
    try {
      self.aicPackageList = []
      const data = yield Api.getAicPackageList()
      const result = data.msg
      const aicPackageList = result?.packages
      const membershipExpiryDate = result?.membershipExpiryDate
      if (aicPackageList) {
        // Sort the packages array so that recommended packages appear first
        self.aicPackageList = aicPackageList?.sort((a, b) => b.isRecommended - a.isRecommended)

        const selectedPackage = self.aicPackageList[0]
        self.rootStore.PaymentStore.updatedAicMembershipData(selectedPackage, isAicMembershipAdded)
        self.rootStore.PaymentStore.setUseWalletBalanceForAic(false)
        self.membershipExpiryDate = membershipExpiryDate
      }
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAicPackageList', sentryLogText: 'getAicPackageList' })
    }
  }),

  showAicBuyingModal: flow(function* () {
    try {
      yield self.getAicPackageList(true)
      if (self.aicPackageList.length) {
        const promise = [self.rootStore.CashierStore.getCashierData(false, false)]
        yield Promise.all(promise)
        self.rootStore.PaymentStore.setUseWalletBalanceForAic(true)
        self.setAicBuyingModalVisible(true)
      }
      return true
    } catch {
      return false
    }
  })
})

export const AICModel = types
  .model('AIC')
  .extend(withRootStore)
  .volatile(() => ({
    showInviteModal: false,
    filterValues: ACTION_HISTORY_FILTERS_DEFAULT_STATE,
    aicTransactions: [] as object[],
    apiError: false,
    isFilterModalVisible: false,
    totalPages: {},
    offset: {},
    latestApiCallTime: 0,
    aicMemberData: {
      aicMember: false,
      aicActiveMember: false,
      membershipExpiryDate: '',
      powerUpUsedCount: 0,
      totalPowerUpCount: 0,
      isPowerActive: false,
      powerUpStartTime: '',
      powerUpEndTime: '',
      totalBenefits: 0,
      lastMonthBenefits: 0
    },
    aicMemberAPIData: {
      aicMember: false,
      aicActiveMember: false,
      membershipExpiryDate: '',
      powerUpUsedCount: 0,
      totalPowerUpCount: 0,
      isPowerActive: false,
      powerUpStartTime: '',
      powerUpEndTime: '',
      totalBenefits: 0,
      lastMonthBenefits: 0
    },
    otherAicMemberData: {},
    inviteErrorMessage: '',
    inviteResponse: {},
    aicBenefitsModalType: '' as AicBenefitsModalType | '',
    aicBenefitsModalData: {},
    showAppIconChangeCard: false,
    appIconName: '',
    aicPackageList: [] as Array<AicPackageType>,
    aicBuyingModalVisible: false,
    membershipExpiryDate: '',
    isAicDataFetched: false
  }))
  .actions((self) => ({
    setShowAppIconChangeCard: (value: boolean): void => {
      self.showAppIconChangeCard = value
    },

    openAicBenefitsModal: (modalType: AicBenefitsModalType, data = {}): void => {
      self.aicBenefitsModalType = modalType
      self.aicBenefitsModalData = data
    },

    closeAicBenefitsModal: (): void => {
      self.aicBenefitsModalType = ''
    },

    shouldShowInviteModal: (): void => {
      const aicInviteData = self.rootStore.AppStateStore.aicInviteData
      if (Object.keys(aicInviteData).length && aicInviteData?.active_member === true) self.showInviteModal = true
    },
    updateShowInviteModal: (value: boolean): void => {
      self.showInviteModal = value
    },

    updateInviteErrorMessage: (value: string): void => {
      self.inviteErrorMessage = value
    },

    setIsFilterModalVisible: (value: boolean): void => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },

    updateFilterValues: (filterValues: typeof ACTION_HISTORY_FILTERS_DEFAULT_STATE): void => {
      self.filterValues = filterValues
    },

    resetFilters: (): void => {
      self.filterValues = ACTION_HISTORY_FILTERS_DEFAULT_STATE
    },

    updateTransactionData: (transactionType: string, transactionItems: object[]): void => {
      if (self.offset[transactionType] === 0 || !self.aicTransactions) {
        self.aicTransactions = transactionItems
      } else {
        self.aicTransactions = [...self.aicTransactions, ...transactionItems]
      }
    },

    updateTotalPages: (transactionType: string, totalPages: number): void => {
      self.totalPages = { ...self.totalPages, [transactionType]: totalPages }
    },

    updateAicMemberData: (aicMemberData: IAICMemberData, isAicDataFetched = false): void => {
      self.aicMemberData = { ...self.aicMemberData, ...aicMemberData }
      if (isAicDataFetched) {
        self.aicMemberAPIData = { ...self.aicMemberAPIData, ...aicMemberData }
      }
      if (!self.isAicDataFetched) self.isAicDataFetched = isAicDataFetched
    },

    setAicBuyingModalVisible: (value: boolean): void => {
      self.aicBuyingModalVisible = value
    },

    resetAICStoreData: () => {
      self.aicBuyingModalVisible = false
      self.aicMemberData = {
        aicMember: false,
        aicActiveMember: false,
        membershipExpiryDate: '',
        powerUpUsedCount: 0,
        totalPowerUpCount: 0,
        isPowerActive: false,
        powerUpStartTime: '',
        powerUpEndTime: '',
        totalBenefits: 0,
        lastMonthBenefits: 0
      }
      self.aicMemberAPIData = {
        aicMember: false,
        aicActiveMember: false,
        membershipExpiryDate: '',
        powerUpUsedCount: 0,
        totalPowerUpCount: 0,
        isPowerActive: false,
        powerUpStartTime: '',
        powerUpEndTime: '',
        totalBenefits: 0,
        lastMonthBenefits: 0
      }
      self.isAicDataFetched = false
      self.aicPackageList = []
    }

  }))
  .actions(aicActions)
  .views((self) => ({
    get isPowerUpActive(): boolean {
      return self.aicMemberData?.isPowerActive && new Date(self.aicMemberData.powerUpEndTime).getTime() > Date.now()
    },

    get isMembershipNearExpiry(): boolean {
      const { startShowRenewDays } = self.rootStore.AppStaticConfigStore.aicConfig || {}
      const membershipExpiryDate = self.aicMemberData?.membershipExpiryDate

      const daysLeftInExpiry = membershipExpiryDate ? Math.ceil(getDifferenceInDays(membershipExpiryDate)) : 0
      return daysLeftInExpiry <= startShowRenewDays
    }
  }))
