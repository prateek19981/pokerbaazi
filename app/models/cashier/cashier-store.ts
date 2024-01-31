import { cast, flow, types } from 'mobx-state-tree'

import { DIALOG_STATE, PaymentStatus, SNACKBAR_STATUS } from '@constants'
import { Api, ERROR_CODES, ErrorHandler } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TUTORIAL_START_SCREEN } from '@screens'

export const CashierModel = types
  .model('CashierStore')
  .extend(withRootStore)
  .props({
    neverShowBonusModal: types.optional(types.boolean, false),
    neverShowCloseNudgeDialog: types.optional(types.boolean, false),
    closedTransactionIds: types.optional(types.array(types.string), [])
  })
  .volatile(() => ({
    bonus: 0,
    totalBalance: 0,
    lockedAmount: 0,
    rewardPoints: 0,
    practiceChips: 0,
    availableLimit: 0,
    minimumDeposit: 0,
    isPracticeChipsClaimed: false,
    withdrawableAmount: 0,
    commission: 0,
    isLoading: false,
    isClaimingPracticeChips: false,
    isBalanceInitiallyFetched: false,
    showBonusModal: false,
    showRedeemBonusModal: false,
    signUpBonusAmount: 0,
    signUpBonusType: '',
    pendingBonuses: [],
    totalBonusAmount: 0,
    releaseDocument: '',
    bonusType: '',
    aadharDigilockerUrl: '',
    bonusModalData: {},
    ftdBonusAmount: 0,
    showBonusEnquiry: false,
    showPendingDeposit: true,
    pendingDeposits: {},
    showFailedDeposit: true,
    winAmount: 0,
    depositAmount: 0,
    availableCount: 0,
    practiceGameAutoJoinLoader: false,
  }))
  .actions((self) => ({
    updateCashierDetails: (balances) => {
      self.bonus = balances.real.bonus
      self.totalBalance = balances.real.derived_total_balance
      self.lockedAmount = balances.real.locked
      self.practiceChips = balances.practice.total
      self.rewardPoints = balances.reward_points.total
      self.withdrawableAmount = balances.real.withdrawable || 0
      self.availableLimit = balances.real.available_limit
      self.minimumDeposit = +balances.real.minimum_deposit
      self.winAmount = balances.real.derived_win_amount || 0
      self.depositAmount = balances.real.derived_deposit_amount || 0
      self.availableCount = balances.real.available_count || 0
      self.isPracticeChipsClaimed = balances.practice.is_practice_chips_claimed
      self.commission = balances.commission.withdrawable || 0
      self.ftdBonusAmount = balances.fpp_bonus?.total || 0
      self.showBonusEnquiry = !!balances.fpp_bonus?.have_fpp

      if (balances.pending_deposit?.list?.length) {
        const pendingDeposits = { ...self.pendingDeposits }
        balances.pending_deposit.list.forEach((pendingDeposit) => {
          if (!pendingDeposits[pendingDeposit?.txnid]) {
            pendingDeposits[pendingDeposit.txnid] = {
              paymentStatus: pendingDeposit.status,
              txnId: pendingDeposit.txnid,
              amount: pendingDeposit.amount,
              createdDate: pendingDeposit.created_date,
              updatedDate: pendingDeposit.updated_date,
            }
          }
        })
        self.pendingDeposits = pendingDeposits
      }
      self.rootStore.WithDrawStore.toggleTransferSuccessModal(false)
      self.closedTransactionIds = cast(self.closedTransactionIds.filter(transactionId => self.pendingDeposits[transactionId]))
    },

    setShowPendingDeposit: (value) => {
      self.showPendingDeposit = value
    },

    showFailedDeposit: (value) => {
      self.showFailedDeposit = value
    },

    setRedeemBonusAmount: (amount = 0) => {
      self.signUpBonusAmount = amount
    },

    setRedeemBonusModal: (value: boolean, bonusType: string, releaseDocument?: string, aadharDigilockerUrl?: string) => {
      self.showRedeemBonusModal = value
      self.releaseDocument = releaseDocument
      self.bonusType = bonusType
      self.aadharDigilockerUrl = aadharDigilockerUrl
    },

    setShowBonusModal: (value: boolean, bonusModalData?: any, checkCurrentRouteName = true) => {
      if (self.showBonusModal !== value) {
        self.showBonusModal = value && !self.neverShowBonusModal && (self.rootStore.NavigationState.currentRouteName !== TUTORIAL_START_SCREEN || !checkCurrentRouteName)
      }
      if (value && bonusModalData) {
        self.bonusModalData = bonusModalData
      }
      self.rootStore.setForceHideAppModals(value)
    },

    addClosedTransactionId: (txnId: string) => {
      if (txnId && !self.closedTransactionIds.includes(txnId)) {
        self.closedTransactionIds = cast([...self.closedTransactionIds, txnId])
      }
    },

    setNeverShowCloseNudgeDialog: (value) => {
      if (self.neverShowCloseNudgeDialog !== value) {
        self.neverShowCloseNudgeDialog = value
      }
    },

    toggleNeverShowBonusModal: () => {
      self.neverShowBonusModal = !self.neverShowBonusModal
    },

    setPracticeGameAutoJoinLoader: (value: boolean) => {
      self.practiceGameAutoJoinLoader = value
    },

    clearCashierData: () => {
      self.bonus = 0
      self.totalBalance = 0
      self.lockedAmount = 0
      self.rewardPoints = 0
      self.practiceChips = 0
      self.availableLimit = 0
      self.minimumDeposit = 0
      self.isPracticeChipsClaimed = false
      self.withdrawableAmount = 0
      self.commission = 0
      self.isLoading = false
      self.isClaimingPracticeChips = false
      self.isBalanceInitiallyFetched = false
      self.showBonusModal = false
      self.signUpBonusAmount = 0
      self.signUpBonusType = ''
      self.pendingBonuses = []
      self.neverShowBonusModal = false
      self.ftdBonusAmount = 0
      self.pendingDeposits = {}
      self.closedTransactionIds = cast([])
    },
  }))
  .actions((self) => ({
    getCashierData: flow(function* (recalculateCoinCriteria = false, showFailedError = true) {
      try {
        self.isLoading = true
        self.isBalanceInitiallyFetched = self.isBalanceInitiallyFetched || false
        const payload = [{ key: 'recalculate_coin_criteria', value: recalculateCoinCriteria }]
        const data = yield Api.getCashierBalancesV2(payload)
        self.isLoading = false
        self.isBalanceInitiallyFetched = true
        if (data.msg.response) {
          self.updateCashierDetails(data.msg.response.data)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getCashierBalancesFailed',
          })
        }
      } catch (error) {
        self.isLoading = false
        self.isBalanceInitiallyFetched = false
        if (showFailedError) {
          self.rootStore.onApiError({ error, defaultError: 'getCashierBalancesFailed', sentryLogText: 'getCashierBalances' })
        } else {
          ErrorHandler.log(`Get cashier balances failed: ${error}`)
        }
      }
    }),

    getPendingBonus: flow(function* (isInit = false, txnStatusType = 'pending', bonusType = 'all') {
      try {
        const payload = [
          { key: 'bonus_type', value: bonusType },
          { key: 'txn_status_type', value: txnStatusType },
        ]
        const { msg } = yield Api.getPendingBonus(payload)
        msg.pendingBonuses = msg.pendingBonuses.map(e => ({ ...e, releaseDocument: 'KYC' }))
        if (msg) {
          self.signUpBonusAmount = msg.signUpBonusAmount || 0
          self.signUpBonusType = msg.signUpBonusType || ''
          self.pendingBonuses = msg.pendingBonuses || []
          self.totalBonusAmount = msg.totalBonusAmount || 0
          const signupBonusInfo = (self.pendingBonuses.filter((bonusItem) => bonusItem.bonusType === 'signup') || [])[0] || {}
          isInit && self.setShowBonusModal(msg.showBonusModal || false, { ...signupBonusInfo, bonusAmount: msg.signUpBonusAmount || 0 })
          self.rootStore.UserStore.updateSelectedStateName(msg?.userSelectedState)
        }
      } catch (error) {
        ErrorHandler.log(`Get bonus data failed: ${error}`)
      }
    }),
  }))
  .actions((self) => ({
    claimPracticeChips: flow(function* (showDialog = true) {
      try {
        if (Device.isFree) {
          trackEventCleverTap(TRACK_EVENTS.CLAIM_PRACTICE_CHIPS, self.rootStore.AuthStore)
        }
        self.isClaimingPracticeChips = true
        yield Api.claimPracticeChips()
        const dynamicValues = {
          header: { __DAILY_CLAIM_PRACTICE_CHIPS__: self.rootStore.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
          message: { __DAILY_CLAIM_PRACTICE_CHIPS__: self.rootStore.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
        }
        if (showDialog) {
          self.rootStore.ToasterStore.showDialog({
            status: DIALOG_STATE.SUCCESS,
            header: 'accountApi.practiceChipsClaimedHeader',
            message: 'accountApi.practiceChipsClaimedMessage',
            dynamicValues,
          })
        }
        yield self.getCashierData()
        self.isClaimingPracticeChips = false
      } catch (error) {
        if (error.code === ERROR_CODES.PRACTICE_CHIPS_ALREADY_CLAIMED) {
          const dynamicValues = {
            header: { __DAILY_CLAIM_PRACTICE_CHIPS__: self.rootStore.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
            message: { __DAILY_CLAIM_PRACTICE_CHIPS__: self.rootStore.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
          }
          self.rootStore.ToasterStore.showDialog({
            status: DIALOG_STATE.FAILURE,
            header: 'accountApi.practiceChipsAlreadyClaimedHeader',
            message: 'accountApi.practiceChipsClaimedMessage',
            note: 'accountApi.practiceChipsAlreadyClaimedMessage',
            dynamicValues,
          })
        } else {
          self.rootStore.onApiError({ error, defaultError: 'practiceChipsClaimFailed', sentryLogText: 'claimPracticeChips' })
        }
        self.isClaimingPracticeChips = false
      }
    }),

    getPendingDepositsStatus: flow(function* () {
      try {
        const transactionIds = Object.keys(self.pendingDeposits).filter(transactionId => (
          !self.closedTransactionIds.includes(transactionId) &&
          ![PaymentStatus.SUCCESS, PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(self.pendingDeposits[transactionId]?.paymentStatus?.toLowerCase())))
        if (transactionIds?.length <= 0) return

        const payload = { txn_id: transactionIds.join(',') }

        const result = yield Api.getPaymentStatus(payload)
        const pendingPayments = { ...self.pendingDeposits }
        result.msg.forEach(pendingPayment => {
          pendingPayments[pendingPayment.txnid] = { ...self.pendingDeposits[pendingPayment.txnid], ...pendingPayment }
        })
        self.pendingDeposits = pendingPayments
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'fetchPaymentStatusFailed', sentryLogText: 'getPaymentStatus' })
      }
    }),

    forceFailPayment: flow(function* (txnId: string, extraPayload: any = {}) {
      try {
        if (txnId) {
          const result = yield Api.forceFailPayment({ txn_id: txnId, ...extraPayload })
          if (self.pendingDeposits[txnId]) {
            self.pendingDeposits = {
              ...self.pendingDeposits,
              [txnId]: {
                ...self.pendingDeposits[txnId],
                paymentStatus: result.msg?.paymentStatus,
              },
            }
          }
        }
      } catch (error) {
        ErrorHandler.log(JSON.stringify({ error, defaultError: 'somethingWentWrong', sentryLogText: 'forceFailPayment' }))
      }
    }),

  }))
