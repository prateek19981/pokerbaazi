import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS, WithdrawalType } from '@constants'
import { Api, Logger } from '@services'
import { BannedType, formatNumber } from '@utils'

import { withRootStore } from '../../models/extensions/with-root-store'

const withdrawActions = (self) => ({

  toggleTDSDialog: (status = false): void => {
    self.isTDSDialogOpen = status
  },

  toggleTransferConfirmDialog: (status = false): void => {
    self.isTransferConfirmDialogOpen = status
  },

  toggleWithdrawDoneStatus: (status = false): void => {
    self.withdrawDone = status
  },

  toggleTransferSuccessModal: (status = false, clearAmount = false): void => {
    self.isAmountTransferred = status
    if (clearAmount) {
      self.intAmount = 0
    }
  },

  updateTdsDetails: (data) => {
    self.tdsDetails = { ...self.tdsDetails, ...data }
  },

  updateAicWithdrawData: (data) => {
    self.aicWithdrawData = data
  },

  updateWithdrawLimits: (data) => {
    self.perTransactionAmountLimit = data.per_transaction_amount_limit
    self.dailyTransactionAmountLimit = data.daily_transaction_amount_limit
    self.dailyTransactionAmountLimitUsed = data.daily_transaction_amount_limit_used
    self.withdrawLimits = data.withdrawLimits
    self.perTransactionAmountLimitCommission = data.commisionLimits.per_transaction_amount_limit_commision
    self.dailyTransactionAmountLimitCommission = data.commisionLimits.daily_transaction_amount_limit_commision
    self.dailyTransactionAmountLimitUsedCommission = data.commisionLimits.daily_transaction_amount_limit_used_commision
    self.withdrawProcessedBy = data.withdraw_processed_by
    self.depositBalance = data.deposit_balance
    self.feePercentage = data.fee_percentage
    self.winBalance = data.win_balance
    self.tdsPercentage = data.tds_percent
    self.withdrawTdsPercent = data.withdraw_tds_percent || 0
    self.commissionTdsPercent = data.commission_tds_percent || 0
    self.minimumWithdrawLimit = data.min_withdrawable_amount_limit ?? 50
    self.minimumCommissionWithdrawLimit = data.min_comm_withdrawable_amount_limit ?? 50
    self.instantWithdrawalAvailableCount = data.instant_withdrawal_available_count || 0
    self.instantWithdrawalMaxCount = data.instant_withdrawal_max_count || 0
    self.upiTransactionAmountLimit = data.upi_transaction_amount_limit || 100000
    self.isExemptedFromInstantWithdrawalFee = data.is_exempted_from_instant_withdrawal_fee || false
    self.isEligibleForDailyFirstFreeWithdrawal = data.is_eligible_for_daily_first_free_withdrawal || false
    self.userFlag = data.userFlag || 0
    self.withdrawalCountLimits = data.is_standard_withdrawal_chargable ? data.cohort_user && data.withdrawal_count_limits : data.withdrawal_count_limits

    self.rateOfNormalWithdrawFee = data.rate_of_normal_withdrawal_fee
    self.rateOfInstantWithdrawalFee = data.rate_of_instant_withdrawal_fee
    self.isStandardWithdrawalChargable = data.is_standard_withdrawal_chargable
    self.normalFreeMonthlyWithdrawCount = data.normal_free_monthly_withdraw_count
    self.normalFreeMonthlyWithdrawConsumedCount = data.normal_free_monthly_withdraw_consumed_count
    self.isCohortUser = data.cohort_user
    self.isInstantWithdrawDisabled = data.is_instant_withdraw_disabled
    if (data.tds_bonus) {
      const {
        is_active: isActive = false,
        valid_till: validTill = '',
        max_amount_limit: maxAmountLimit = 0,
        consumed_amount: consumedAmount = 0,
        total_count: totalCount = 0,
        consumed_count: consumedCount = 0
      } = data.tds_bonus
      self.tdsBonus = { isActive, validTill, maxAmountLimit, consumedAmount, totalCount, consumedCount }
      self.tdsExemptedCurrentBalance = data.tds_exempted_current_balance || 0
    }
  },

  resetWithdrawLimitsViewCount: flow(function *() {
    self.withdrawLimitsNoteDisplayedCount = 0
    yield self.rootStore.AppStateStore.updateUserFireStoreData({ withdrawLimitsNoteDisplayedCount: 0 })
  }),

  getWithdrawData: flow(function *() {
    try {
      const { isNewWithdrawApi } = self.rootStore.AppStaticConfigStore.cashierConfig
      const result = yield isNewWithdrawApi ? Api.withdrawDataV2() :  Api.withdrawData()
      const { account, kycStatus, balances, aic } = result.msg
      self.rootStore.UserStore.updateAccount(account)
      self.rootStore.UserStore.updateKycStatus(kycStatus)
      self.rootStore.CashierStore.updateWithdrawableAmount(balances.withdrawable)
      self.rootStore.LockedAmountStore.updateWithdrawBalance(balances)
      self.winBalance = balances.win
      if (aic) self.updateAicWithdrawData(aic)

      return result.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'withdrawLimitExceeded', sentryLogText: 'withdrawLimits' })
      return {}
    }
  }),

  getWithdrawLimits: flow(function *(updateViewCount) {
    try {
      const result = yield Api.withdrawLimitsV2()
      self.updateWithdrawLimits(result.msg.response.data)
    } catch (error) {
      Logger.log(error)
      self.rootStore.onApiError({ error, defaultError: 'withdrawLimitExceeded', sentryLogText: 'withdrawLimits' })

    } finally {
      const isNewWithdrawFlow = self.isStandardWithdrawalChargable || !!self.withdrawalCountLimits
      const withdrawLimitsDiscVisitCountLimit = self.rootStore.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawLimitsNoteDisplayCount || 3
      const withdrawLimitsDiscVisitCount = self.withdrawLimitsNoteDisplayedCount

      if (updateViewCount && isNewWithdrawFlow && withdrawLimitsDiscVisitCount < withdrawLimitsDiscVisitCountLimit) {
        const fsUserData = self.rootStore.AppStateStore.fsUserData
        const withdrawLimitsNoteViewCount = fsUserData?.withdrawLimitsNoteDisplayedCount || 0
        self.withdrawLimitsNoteDisplayedCount = withdrawLimitsNoteViewCount
        if (withdrawLimitsNoteViewCount < withdrawLimitsDiscVisitCountLimit) {
          const updatedCount = withdrawLimitsNoteViewCount + 1
          yield self.rootStore.AppStateStore.updateUserFireStoreData({ withdrawLimitsNoteDisplayedCount: updatedCount })
        }
      }
    }
  }),

  updateAmountToWithDraw: (value: string | number = '') => {
    const transformedString = String(value).split(',').join('')
    const strToNum = parseInt(transformedString)
    const num = isNaN(strToNum) ? 0 : strToNum
    self.intAmount = num
    self.amount = formatNumber(num)
  },

  /** account-api-invokes call for withdraw money */
  withdrawMoney: flow(function *(screenId: string, otp: string, isCommission = false, isTransfer = false, mode = '', isInstantWithdraw = false, userLocationRequired = false) {
    self.toggleWithdrawDoneStatus(false)
    self.rootStore.OtpStore.setOtpError(false)
    try {
      self.isWithdrawAmountLoading = true
      self.isInstantWithdraw = isInstantWithdraw

      const locationCheckPayload = yield self.rootStore.AuthStore.getLocationCheckPayloads(userLocationRequired)
      if (locationCheckPayload?.locationPermissionBlocked) {
        self.isWithdrawAmountLoading = false
        return
      }
      const payload = {
        amount: isCommission ? self.rootStore.CashierStore.commission : self.intAmount,
        type: isCommission ? 'commission' : 'cash',
        txn_type: isTransfer ? 'transfer' : 'withdraw',
        process_type: isInstantWithdraw ? 'instant' : 'normal',
        mode,
        ...locationCheckPayload
      }
      const isNewWithdrawApi = self.rootStore?.AppStaticConfigStore?.cashierConfig?.isNewWithdrawApi
      const result = yield isNewWithdrawApi ? Api.withdrawAmountV4(payload) : Api.withdrawAmountV2(payload)
      self.isWithdrawAmountLoading = false
      const { msg } = result
      self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
      const { response } = msg
      self.isFraud = !!(response.data && response.data.is_fraud)
      self.lastWithdrawTxnId = response.data && response.data.ref_no
      self.rootStore.CashierStore.updateWithdrawDetails([self.lastWithdrawTxnId])

      if (isCommission && isTransfer) {
        self.toggleTransferSuccessModal(true)
      } else {
        // self.intAmount = 0
        self.toggleWithdrawDoneStatus(true)
      }
    } catch (error) {
      console.log(error?.code, error?.message)
      self.isWithdrawAmountLoading = false
      if (error?.code === 1 || error?.code === 0) {
        return { isError: true }
      } else {
        if (error?.code === 422110 || error?.code === 422111) {
          // 422110: Partial Banned(Without KYC/Pre-KYC)
          // 422111: Hard Banned

          if (!userLocationRequired) return { 'user_location_required': true }

          const bannedType = error?.code === 422110 ? BannedType.PARTIAL : BannedType.HARD
          self.rootStore.AuthStore.setUserBannedType(bannedType)

        }
        self.rootStore.onApiError({ error, defaultError: 'withdrawMoneyFailed', sentryLogText: 'withdrawAmount' })
      }
    }
  }),

  /** account-api-invokes call for transfer rewards/commission money */
  transferRewardsToWithdrawable: flow(function *() {

    self.toggleWithdrawDoneStatus(false)
    const payload = {
      amount: self.rootStore.CashierStore.commission,
      type: 'commission',
      txn_type: 'transfer',
      process_type: 'normal',
      mode: ''
    }
    self.rootStore.OtpStore.setOtpError(false)
    try {
      const isNewWithdrawApi = self.rootStore?.AppStaticConfigStore?.cashierConfig?.isNewWithdrawApi
      self.isWithdrawAmountLoading = true
      yield isNewWithdrawApi ? Api.withdrawAmountV4(payload) : Api.withdrawAmountV2(payload)
      self.isWithdrawAmountLoading = false
      self.toggleTransferSuccessModal(true)
      return { success: true }
    } catch (error) {
      self.toggleTransferSuccessModal(true)
      self.isWithdrawAmountLoading = false
      self.rootStore.onApiError({ error, defaultError: 'withdrawMoneyFailed', sentryLogText: 'withdrawAmount' })
      return { success: false }
    }
  }),

  /**
   * make post withdraw check account-api-invokes call
   */
  postWithdrawAmount: flow(function *(withdrawalAmount: string | number, withdrawableAmount: string | number) {
    self.updateAmountToWithDraw(withdrawalAmount)
    const minimumWithdrawAllowed = self.minimumWithdrawLimit
    if (((self.intAmount < minimumWithdrawAllowed) && (withdrawableAmount >= minimumWithdrawAllowed))) {
      self.rootStore.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.postWithdrawAmountInsufficientAmount',
        dynamicValues: { '__AMOUNT__': minimumWithdrawAllowed }
      })
    } else if (((self.intAmount < minimumWithdrawAllowed) && (withdrawableAmount < minimumWithdrawAllowed))) {
      self.rootStore.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.postWithdrawAmountInsufficient'
      })
    } else if (withdrawalAmount > withdrawableAmount) {
      self.rootStore.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.postWithdrawAmountInsufficient'
      })
    }
    else {
      try {
        const payload = {
          amount: self.intAmount,
          type: 'cash',
          txn_type: 'withdraw'
        }
        self.isPostWithdrawAmountLoading = true
        const isNewWithdrawApi = self.rootStore.AppStaticConfigStore.cashierConfig.isNewWithdrawApi
        const result = yield isNewWithdrawApi ? Api.postWithdrawAmountV4(payload) : Api.postWithdrawAmountV2(payload)
        const { msg } = result
        self.toggleTDSDialog(true)

        self.updateTdsDetails(msg)
        self.amount = ''
        self.isPostWithdrawAmountLoading = false

        self.tdsBonusWithdrawCheck = {
          [WithdrawalType.NORMAL]: { isApplied: msg.normal?.tdsBonus?.isApplied, amount: msg.normal?.tdsBonus?.amount },
          [WithdrawalType.INSTANT]: { isApplied: msg.instant?.tdsBonus?.isApplied, amount: msg.instant?.tdsBonus?.amount },
          isApplied: msg.tdsBonus.isApplied,
          amount: msg.tdsBonus.amount
        }

      } catch (error) {
        self.isPostWithdrawAmountLoading = false
        self.rootStore.onApiError({ error, defaultError: 'postWithdrawAmountFailed', sentryLogText: 'postWithdrawAmount' })
      }
    }
  })
})

export const WithdrawModel = types
  .model('WithDrawStore')
  .extend(withRootStore)
  .actions(withdrawActions)
  .volatile(() => ({
    amount: '',
    withdrawLimits: [],
    isTDSDialogOpen: false,
    isTransferConfirmDialogOpen: false,
    isWithdrawAmountLoading: false,
    isPostWithdrawAmountLoading: false,
    intAmount: 0,
    withdrawDone: false,
    isAmountTransferred: false,
    isFraud: false,
    minimumWithdrawLimit: 100,
    minimumCommissionWithdrawLimit: 50,
    instantWithdrawalAvailableCount: 0,
    instantWithdrawalMaxCount: 0,
    perTransactionAmountLimit: 0,
    dailyTransactionAmountLimit: 0,
    dailyTransactionAmountLimitUsed: 0,
    perTransactionAmountLimitCommission: 0,
    dailyTransactionAmountLimitCommission: 0,
    dailyTransactionAmountLimitUsedCommission: 0,
    lastWithdrawTxnId: null,
    withdrawProcessedBy: '',
    depositBalance: 0,
    feePercentage: 0,
    winBalance: 0,
    tdsPercentage: 0,
    tdsDetails: {
      tdsRequired: false,
      taxableAmount: 0,
      nonTaxableAmount: 0,
      tds: 0,
      fee: 0,
      exemptedAmount: 0,
      tdsPercent: 0,
      feePercent: 0,
      feeApplicableAmount: 0,
      intAmount: 0,
      tdsBonus: {
        isApplied: false,
        amount: 0
      },
      instant: {
        discountRateApplicableOnFee: 0,
        rateOfFee: 0,
        feeAmount: 0,
        isFeeWaived: false,
        amount: 0,
        discountAmountApplicableOnFee: 0,
        isEligibleForDailyFirstFreeWithdrawal: false,
        tdsBonus: {
          isApplied: false,
          amount: 0
        },
        tds: 0,
        taxableAmount: 0,
        nonTaxableAmount: 0
      },
      normal: {
        discountRateApplicableOnFee: 0,
        rateOfFee: 0,
        feeAmount: 0,
        isFeeWaived: false,
        amount: 0,
        discountAmountApplicableOnFee: 0,
        tdsBonus: {
          isApplied: false,
          amount: 0
        },
        tds: 0,
        taxableAmount: 0,
        nonTaxableAmount: 0,
        isEligibleForDailyFirstFreeWithdrawal: false
      }
    },
    isInstantWithdraw: false,
    upiTransactionAmountLimit: 100000,
    isExemptedFromInstantWithdrawalFee: false,
    isEligibleForDailyFirstFreeWithdrawal: false,
    userFlag: 0,
    withdrawalCountLimits: null,
    isWithdrawLimitsInfoNoteVisible: false,
    isStandardWithdrawalChargable: false,
    normalFreeMonthlyWithdrawCount: 0,
    normalFreeMonthlyWithdrawConsumedCount: 0,
    tdsExemptedCurrentBalance: 0,
    rateOfNormalWithdrawFee: 0,
    rateOfInstantWithdrawalFee: 0,
    isCohortUser: false,
    isInstantWithdrawDisabled: false,
    tdsBonus: {
      isActive: false,
      validTill: '',
      maxAmountLimit: 0,
      consumedAmount: 0,
      totalCount: 0,
      consumedCount: 0
    },
    tdsBonusWithdrawCheck: {
      isApplied: false,
      amount: 0,
      [WithdrawalType.NORMAL]: { isApplied: false, amount: 0 },
      [WithdrawalType.INSTANT]: { isApplied: false, amount: 0 }
    },
    aicWithdrawData: {
      aicMember: false,
      expiryDate: '',
      totalWithdrawCount: 0,
      usedWithdrawCount: 0,
      validThrough: '',
      withdrawalFeeSaved: 0,
      monthlyRenewDate: '',
      membershipStartDate: ''
    }
  }))
  .props({
    withdrawLimitsNoteDisplayedCount: 0
  })
