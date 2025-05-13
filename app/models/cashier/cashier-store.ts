import { cast, flow, types } from 'mobx-state-tree'

import { BonusType, DIALOG_STATE, NUDGE_INITIATED_DATE, NUDGE_TYPES, PaymentStatus, SNACKBAR_STATUS, TransactionType } from '@constants'
import { Api, ERROR_CODES, Logger } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'
import { Device, TRACK_EVENTS, getDateDiffInMilliseconds, trackEventCleverTap } from '@utils'
import { TUTORIAL_START_SCREEN } from '@screens'
import { CashierBalanceResponse } from '../poker-tables'

export const CashierModel = types
  .model('CashierStore')
  .extend(withRootStore)
  .props({
    neverShowBonusModal: types.optional(types.boolean, false),
    neverShowCloseNudgeDialog: types.optional(types.boolean, false),
    closedTransactionIds: types.optional(types.array(types.string), []),
    depositTransactionIds: types.optional(types.array(types.string), []),
    withdrawTransactionIds: types.optional(types.array(types.string), []),
    tdsDeductionNudge: types.optional(types.map(types.map(types.boolean)), {}),
  })
  .volatile(() => ({
    bonus: 0,
    totalBalance: 0,
    lockedAmount: 0,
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
    depositTransactionData: {},
    withdrawTransactionData: {},
    fyTdsSettlementSummary: null,
    tdsDeductionDetailsFetched: false,
    txnNudgesFetched: false,
    isPromoAllowedInAic: false,
    totalCashbackSavings: {}
  }))
  .actions((self) => ({
    updateDepositTransactionIds: (ids) => {
      ids.forEach((id) => {
        if (id && !self.depositTransactionIds.includes(id)) {
          self.depositTransactionIds = cast([...self.depositTransactionIds, id])
        }
      })

    },
    updateWithdrawDetails: (ids) => {
      ids.forEach((id) => {
        if (id && !self.withdrawTransactionIds.includes(id)) {
          self.withdrawTransactionIds = cast([...self.withdrawTransactionIds, id])
        }
      })

    },
    removeTransactionIds: (ids) => {
      ids.forEach((id) => {
        if (id && self.depositTransactionIds.includes(id)) {
          const depositId = self.depositTransactionIds.filter((item) => item !== id)
          self.depositTransactionIds = depositId.length > 0 ? cast([...depositId]) : cast([])
        }

        if (id && self.withdrawTransactionIds.includes(id)) {
          const withdrawId = self.withdrawTransactionIds.filter((item) => item !== id)
          self.withdrawTransactionIds = withdrawId.length > 0 ? cast([...withdrawId]) : cast([])
        }

        if (id && self.closedTransactionIds.includes(id)) {
          const closedId = self.closedTransactionIds.filter((item) => item !== id)
          self.closedTransactionIds = closedId.length > 0 ? cast([...closedId]) : cast([])
        }
      })
    },

    removeTransactionData: (ids) => {
      ids.forEach((id) => {

        if (id && self.depositTransactionData[id]) {
          delete self.depositTransactionData[id]
          self.depositTransactionData = { ...self.depositTransactionData }
        }

        if (id && self.withdrawTransactionData[id]) {
          delete self.withdrawTransactionData[id]
          self.withdrawTransactionData = { ...self.withdrawTransactionData }

        }

      })
    },

    addClosedTransactionId: (txnId: string) => {
      if (txnId && !self.closedTransactionIds.includes(txnId)) {
        self.closedTransactionIds = cast([...self.closedTransactionIds, txnId])
      }
    }
  }))
  .actions((self) => ({

    updateWithdrawableAmount: (amount) => {
      self.withdrawableAmount = amount
    },
    updateCashierDetails: (balances) => {
      self.commission = balances.commission

      if (balances.real) {
        self.bonus = balances.real.bonus
        self.totalBalance = balances.real.totalBalance
        self.lockedAmount = balances.real.lockedAmount
        self.withdrawableAmount = balances.real.withdrawableAmount
        self.availableLimit = balances.real.availableLimit
        self.minimumDeposit = balances.real.minimumDeposit
        self.winAmount = balances.real.winAmount
        self.depositAmount = balances.real.depositAmount
        self.availableCount = balances.real.availableCount
      }
      if (balances.fppBonus) {
        self.ftdBonusAmount = balances.fppBonus.total
        self.showBonusEnquiry = !!balances.fppBonus.haveFpp
      }
      if (balances.practice) {
        self.practiceChips = balances.practice.total
        self.isPracticeChipsClaimed = balances.practice.isPracticeChipsClaimed
      }
      if (balances.fyTdsSettlementSummary) {
        self.fyTdsSettlementSummary = balances.fyTdsSettlementSummary
      }

      if (balances.pendingDeposits) {
        const depositId = []
        const pendingDeposits = { ...self.pendingDeposits };

        (balances.pendingDeposits.forEach((pendingDeposit) => {
          depositId.push(pendingDeposit?.txnId)
          if (!pendingDeposits[pendingDeposit?.txnId]) {
            pendingDeposits[pendingDeposit.txnId] = pendingDeposit
          }
        }))
        self.updateDepositTransactionIds(depositId)
        self.pendingDeposits = pendingDeposits

      }

      self.isPromoAllowedInAic = balances.isPromoAllowedInAic
      self.rootStore.WithDrawStore.toggleTransferSuccessModal(false)

    },

    updateTdsDeductionNudge: (userId, val) => {
      let tdsDeductionNudge = self.tdsDeductionNudge[userId]
      if (tdsDeductionNudge) {
        tdsDeductionNudge = {
          ...tdsDeductionNudge,
          [val]: true
        }
      } else {
        tdsDeductionNudge = {
          [val]: true
        }
      }
      self.tdsDeductionNudge.set(userId, tdsDeductionNudge)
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
      self.fyTdsSettlementSummary = null
      self.pendingDeposits = {}
      self.closedTransactionIds = cast([])
      self.depositTransactionIds = cast([])
      self.withdrawTransactionIds = cast([])
      self.withdrawTransactionData = {}
      self.depositTransactionData = {}
      self.tdsDeductionDetailsFetched = false
      self.txnNudgesFetched = false
      self.totalCashbackSavings = {}
    },

    setTotalCashbackSavings: (data) => {
      self.totalCashbackSavings = {
        ...data
      }
    }
  }))
  .actions((self) => ({

    getCashierBalance: flow(function* (): Generator<any, CashierBalanceResponse, any> {
      const payload = [{ key: 'balance_types', value: 'practice,real' }]
      const data = yield Api.getCashierBalancesV2(payload)
      const { practice, real } = data?.msg || {}
      return { balance: real?.totalBalance || 0, practiceBalance: practice?.total || 0 }
    }),

    getCashierData: flow(function* (recalculateCoinCriteria = false, showFailedError = true) {
      try {
        self.isLoading = true
        self.isBalanceInitiallyFetched = self.isBalanceInitiallyFetched || false

        const ledgerResetNudgesEndDate = self.rootStore.AppStaticConfigStore?.cashierConfig?.ledgerResetNudgesEndDate || '2024-04-10 00:00:00'
        const fetchTaxLedgerResetDetails = getDateDiffInMilliseconds(Date.now(), ledgerResetNudgesEndDate) > 0
        if (!fetchTaxLedgerResetDetails) {
          self.tdsDeductionDetailsFetched = true
        }
        const payload = [{ key: 'recalculate_coin_criteria', value: recalculateCoinCriteria }, { key: 'balance_types', value: 'pending_withdraws,commission,practice,real,fpp_bonus,pending_deposit' }, fetchTaxLedgerResetDetails && { key: 'is_tds_deducted_fy', value: true }]
        const data = yield Api.getCashierBalancesV2(payload)
        self.isLoading = false
        self.isBalanceInitiallyFetched = true
        if (data.msg) {
          self.updateCashierDetails(data.msg)
          data.msg.pendingWithdraws && self.updateWithdrawDetails(data.msg.pendingWithdraws)
          if (!data.msg.pendingWithdraws?.length && !data.msg.pendingDeposits?.length) {
            self.txnNudgesFetched = true
          }
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getCashierBalancesFailed',
          }) }
        self.tdsDeductionDetailsFetched = true
      } catch (error) {
        self.tdsDeductionDetailsFetched = true
        self.isLoading = false
        self.isBalanceInitiallyFetched = false
        if (showFailedError) {
          self.rootStore.onApiError({ error, defaultError: 'getCashierBalancesFailed', sentryLogText: 'getCashierBalances' })
        } else {
          Logger.error(`Get cashier balances failed: ${error}`, error)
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
          const signupBonusInfo = (self.pendingBonuses.filter((bonusItem) => bonusItem.bonusType === BonusType.SIGN_UP) || [])[0] || {}
          isInit && self.setShowBonusModal(msg.showBonusModal || false, { ...signupBonusInfo, bonusAmount: msg.signUpBonusAmount || 0 })
          self.rootStore.UserStore.updateSelectedStateName(msg?.userSelectedState)
        }
      } catch (error) {
        Logger.log(`Get bonus data failed: ${error}`)
      }
    }),

    fetchTotalCashbackSavings: flow(function* () {
      try {
        self.isLoading = true
        const { msg } = yield Api.getTotalCashbackSavings()
        self.setTotalCashbackSavings(msg)
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        Logger.error('Failed to fetch total cashback savings', error)
      }
    })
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

        // Fetch only those for which status === Pending || In-Process OR no data exist
        const depositId = self.depositTransactionIds.filter(id => {
          const transaction = self.depositTransactionData[id]
          return !transaction ||
            (transaction.paymentStatus.toLowerCase() === PaymentStatus.PENDING ||
             transaction.paymentStatus.toLowerCase() === PaymentStatus.IN_PROCESS)
        })

        const withdrawId = self.withdrawTransactionIds.filter(id => {
          const transaction = self.withdrawTransactionData[id]
          return !transaction ||
            (transaction.paymentStatus.toLowerCase() === PaymentStatus.PENDING ||
             transaction.paymentStatus.toLowerCase() === PaymentStatus.IN_PROCESS)
        })

        const depositPayload = { txn_id: depositId.join(','), }
        const withdrawPayload = { txn_id: withdrawId.join(','), type: TransactionType.WITHDRAWALS, with_bank_details: true }
        const nudgeDate = self.rootStore.AppStaticConfigStore?.cashierConfig?.nudgeInitiatedDate || NUDGE_INITIATED_DATE
        const depositTransaction = { ...self.depositTransactionData }
        const withdrawTransaction = { ...self.withdrawTransactionData }

        if (depositId.length > 0) {
          let updateData = false
          const depositResult = yield Api.getPaymentStatus(depositPayload)
          depositResult.msg.forEach(transaction => {
            if (transaction?.createdDate > nudgeDate) {
              depositTransaction[transaction.txnid] = { ...self.depositTransactionData[transaction.txnid], ...transaction, transactionType: TransactionType.DEPOSIT, nudgeType: NUDGE_TYPES.TXN_NUDGE }
              if (depositTransaction[transaction.txnid].paymentStatus !== self.depositTransactionData[transaction.txnid]?.paymentStatus) {
                updateData = true
              }
            }
          })
          if (updateData && (Object.keys(self.depositTransactionData).length > 0 || Object.keys(self.withdrawTransactionData).length > 0)) {
            self.txnNudgesFetched = true
            self.depositTransactionData = depositTransaction
          }
        }

        if (withdrawId.length > 0) {
          const result = yield Api.getPaymentStatus(withdrawPayload)
          let updateData = false
          result.msg.forEach(transaction => {
            if (transaction?.createdDate > nudgeDate) {
              withdrawTransaction[transaction.txnid] = { ...self.withdrawTransactionData[transaction.txnid], ...transaction, transactionType: TransactionType.WITHDRAWALS, nudgeType: NUDGE_TYPES.TXN_NUDGE }
              if (withdrawTransaction[transaction.txnid].paymentStatus !== self.withdrawTransactionData[transaction.txnid]?.paymentStatus ||
                withdrawTransaction[transaction.txnid].isRefunded !== self.withdrawTransactionData[transaction.txnid]?.isRefunded) {
                updateData = true
              }
            }
          })
          if (updateData && (Object.keys(self.withdrawTransactionData).length > 0 || Object.keys(self.depositTransactionData).length > 0)) {
            self.txnNudgesFetched = true
            self.withdrawTransactionData = withdrawTransaction
          }
        }
        if (Object.keys(self.withdrawTransactionData).length === 0 && Object.keys(self.depositTransactionData).length === 0) {
          self.txnNudgesFetched = true
          self.depositTransactionData = depositTransaction
          self.withdrawTransactionData = withdrawTransaction
        }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        // self.rootStore.onApiError({ error, defaultError: 'fetchPaymentStatusFailed', sentryLogText: 'getPaymentStatus' })
      }
    }),

    forceFailPayment: flow(function* (txnId: string, extraPayload: any = {}) {
      try {
        if (txnId) {
          const result = yield Api.forceFailPayment({ txn_id: txnId, ...extraPayload })
          if (self.depositTransactionData[txnId]) {
            self.depositTransactionData = {
              ...self.depositTransactionData,
              [txnId]: {
                ...self.depositTransactionData[txnId],
                paymentStatus: result.msg?.paymentStatus,
              },
            }
          }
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
        Logger.log(JSON.stringify({ error, defaultError: 'somethingWentWrong', sentryLogText: 'forceFailPayment' }))
      }
    }),

    clearTotalCashbackSavings: () => {
      self.totalCashbackSavings = {}
    }
  }))
  .views((self) => ({
    get getWalletBalance(): number {
      return Math.floor(self.isPromoAllowedInAic ? self.totalBalance : +(self.winAmount + self.depositAmount))
    }
  }))