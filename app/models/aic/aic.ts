import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { ACTION_HISTORY_FILTERS_DEFAULT_STATE, AICActionHistoryConfig, AicBenefitsModalType, APP_ICONS, SNACKBAR_STATUS, AppIconType } from '@constants'
import { Api, DATE_FORMAT, formatDate, Logger, RNChangeIconService } from '@services'
import { Device } from '@utils'

export interface IAICMemberData {
  aicActiveMember: boolean
  membershipExpiryDate: string
  isPowerActive: boolean
  powerUpEndTime: string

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

  getAppIcon: flow(function *() {
    const appIconName = !self.appIconName ? yield RNChangeIconService.getAppIcon() : self.appIconName
    self.appIconName = appIconName
    return appIconName
  }),

  changeAppIcon: flow(function *(icon: AppIconType) {
    const res = yield RNChangeIconService.changeAppIcon(icon)
    if (res) self.appIconName = icon[Device.isAndroid ? 'ANDROID' : 'IOS']
  }),

  checkAppIcon: flow(function *() {
    const appIconName = yield self.getAppIcon()

    const isAicIcon = appIconName === APP_ICONS.AIC[Device.isAndroid ? 'ANDROID' : 'IOS']
    if (!self.aicMemberData?.aicActiveMember && isAicIcon) self.changeAppIcon(APP_ICONS.DEFAULT)
    else if (self.aicMemberData?.aicActiveMember && !isAicIcon) self.setShowAppIconChangeCard(true)
  }),

  postAicInviteData: flow(function *(inviteUser: string) {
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

  postAicPowerUp: flow(function *() {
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
      Logger.log(`Post aic powerup: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
    }
  }),

  fetchActionHistory: flow(function *(transactionType: string, offset = 0) {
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

  getAicBenefits: flow(function *() {
    try {
      const data = yield Api.getAicBenefits()
      const result = data.msg
      return result
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAicBenefitsFailed', sentryLogText: 'getAicBenefits' })
    }
  }),

  getAicCardDetails: flow(function *() {
    try {
      const data = yield Api.getAicCardDetails()
      const result = data.msg
      return result
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAicCardDetailsFailed', sentryLogText: 'getAicCardDetails' })
    }
  }),

  fetchOpponentAicMemberData: flow(function *(userId: number) {
    try {
      let membershipExpired = true
      let powerUpEnded = true
      if (self.otherAicMemberData[userId]) {
        membershipExpired = new Date(self.otherAicMemberData[userId].membershipExpiryDate).getTime() < new Date().getTime()
        powerUpEnded = new Date(self.otherAicMemberData[userId].powerUpEndTime).getTime() < new Date().getTime()
      }
      if (!self.otherAicMemberData[userId] || membershipExpired || powerUpEnded) {
        const data = yield Api.getAicMemberDetails(userId)
        const result = data.msg
        self.otherAicMemberData[userId] = result
      }
      return self.otherAicMemberData[userId]
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'fetchOpponentAicMemberDataFailed', sentryLogText: 'fetchOpponentAicMemberData' })
    }
  }),

  fetchUserAICData: flow(function *(userIds: number[]) {
    try {
      if (!userIds?.length) {
        return undefined
      }
      // Refactor below when BE starts supporting array of userIds
      const result: IAICMultipleMemberData = {}
      for (const userId of userIds) {
        let membershipExpired = true
        let powerUpEnded = true
        if (self.otherAicMemberData[userId]) {
          membershipExpired = new Date(self.otherAicMemberData[userId].membershipExpiryDate).getTime() < new Date().getTime()
          powerUpEnded = new Date(self.otherAicMemberData[userId].powerUpEndTime).getTime() < new Date().getTime()
        }
        if (!self.otherAicMemberData[userId] || membershipExpired || powerUpEnded) {
          const data = yield Api.getAicMemberDetails(userId)
          self.otherAicMemberData[userId] = data?.msg
        }
        result[userId] = self.otherAicMemberData[userId] as IAICMemberData
      }
      return result
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'fetchUserAICData', sentryLogText: 'fetchUserAICData' })
    }
    return undefined
  }),

  getAicDiscountedTickets: flow(function *() {
    try {
      const data = yield Api.getAicDiscountedTickets()
      const result = data.msg
      return result
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'userTargetDetailsFailed', sentryLogText: 'fetchTargetDetails' })
    }
  }),

  updateOtherAicMemberData: function (mData: any) {
    const { userId, aicActiveMember, aicExpiryDate, powerUpActive, powerUpExpiryTime } = mData

    const membershipExpired = new Date(self.otherAicMemberData[userId].membershipExpiryDate).getTime() < new Date().getTime()
    const powerUpEnded = new Date(self.otherAicMemberData[userId].powerUpEndTime).getTime() < new Date().getTime()

    if (!self.otherAicMemberData[userId] || membershipExpired || powerUpEnded) {
      const membershipData = {
        aicActiveMember:
          aicActiveMember !== undefined ? aicActiveMember && !membershipExpired : self.otherAicMemberData?.[userId]?.aicActiveMember,
        membershipExpiryDate: aicExpiryDate ?? self.otherAicMemberData?.[userId]?.membershipExpiryDate,
        isPowerActive: powerUpActive !== undefined ? powerUpActive && !powerUpEnded : self.otherAicMemberData?.[userId]?.isPowerActive,
        powerUpEndTime: powerUpExpiryTime ?? self.otherAicMemberData?.[userId]?.powerUpEndTime
      }
      self.otherAicMemberData[userId] = membershipData
    }
  }
})

export const AICModel = types
  .model('AIC')
  .extend(withRootStore)
  .volatile(() => ({
    showInviteModal: false,
    filterValues: ACTION_HISTORY_FILTERS_DEFAULT_STATE,
    aicTransactions: [],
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
    appIconName: ''
  }))
  .actions((self) => ({

    setShowAppIconChangeCard: (value): void => {
      self.showAppIconChangeCard = value
    },

    openAicBenefitsModal: (modalType, data = {}): void => {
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

    setIsFilterModalVisible: (value: boolean) => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },

    updateFilterValues: (filterValues) => {
      self.filterValues = filterValues
    },

    resetFilters: () => {
      self.filterValues = ACTION_HISTORY_FILTERS_DEFAULT_STATE
    },

    updateTransactionData: (transactionType, transactionItems) => {
      if (self.offset[transactionType] === 0 || !self.aicTransactions) {
        self.aicTransactions = transactionItems
      } else {
        self.aicTransactions = [...self.aicTransactions, ...transactionItems]
      }
    },

    updateTotalPages: (transactionType, totalPages) => {
      self.totalPages = { ...self.totalPages, [transactionType]: totalPages }
    },

    updateAicMemberData: (aicMemberData) => {
      self.aicMemberData = aicMemberData
    }

  }))
  .actions(aicActions)
