import { types, flow } from 'mobx-state-tree'

import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

const CashierStore = types.model('CashierStore')
  .extend(withRootStore)
  .props({
    neverShowBonusModal: types.optional(types.boolean, false)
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
    kyc: {},
    passwordStatus: 0,
    personalInfo: {}
  }))
  .actions((self) => ({
    updateCashierDetails: (balances) => {
      self.bonus = balances.real.bonus
      self.totalBalance = balances.real.total
      self.lockedAmount = balances.real.locked
      self.practiceChips = balances.practice.total
      self.rewardPoints = balances.reward_points.total
      self.withdrawableAmount = balances.real.withdrawable
      self.availableLimit = balances.real.available_limit
      self.minimumDeposit = +balances.real.minimum_deposit
      self.isPracticeChipsClaimed = balances.practice.is_practice_chips_claimed
      self.commission = balances.commission.withdrawable || 0
    },

    setRedeemBonusAmount: (amount = 0) => {
      self.signUpBonusAmount = amount
    },

    setRedeemBonusModal: (value: boolean) => {
      self.showRedeemBonusModal = value
    },

    setShowBonusModal: (value: boolean) => {
      if (self.showBonusModal !== value) {
        self.showBonusModal = value && !self.neverShowBonusModal
      }
    },

    toggleNeverShowBonusModal: () => {
      self.neverShowBonusModal = !self.neverShowBonusModal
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
    }

  }))
  .actions((self) => ({
    getCashierRelatedData: flow(function* (screenId: string, infoPrams = ['personal_info']) {
      try {
        const result = yield Api.getCashierData(infoPrams)
        const data = result?.msg?.response?.data || {}
        const { personal_info: personalInfo, password, kyc } = data || {}
        const { first_name: firstName, last_name: lastName } = personalInfo || {}
        self.kyc = kyc
        self.personalInfo = { firstName, lastName }
        self.passwordStatus = password?.status || 0
      } catch (error) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier data failed: ${error}`)
      }
    }),

    getCashierData: flow(function* (screenId: string, recalculateCoinCriteria = false) {
      try {
        self.isLoading = true
        self.isBalanceInitiallyFetched = self.isBalanceInitiallyFetched || false
        const payload = [
          { key: 'recalculate_coin_criteria', value: recalculateCoinCriteria }
        ]
        const data = yield Api.getCashierBalances(payload)
        self.isLoading = false
        self.isBalanceInitiallyFetched = true
        if (data.msg.response) {
          self.updateCashierDetails(data.msg.response.data)
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.isBalanceInitiallyFetched = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier balances failed: ${error}`)
      }
    }),

    getPendingBonus: flow(function*(isInit = false, txnStatusType = 'pending', bonusType = 'all') {
      try {
        const payload = [
          { key: 'bonus_type', value: bonusType },
          { key: 'txn_status_type', value: txnStatusType }
        ]
        const { msg } = yield Api.getPendingBonus(payload)
        if (msg) {
          self.signUpBonusAmount = msg.signUpBonusAmount || 0
          self.signUpBonusType = msg.signUpBonusType || ''
          self.pendingBonuses = msg.pendingBonuses || []
          self.totalBonusAmount = msg.totalBonusAmount || 0
          isInit && self.setShowBonusModal(msg.showBonusModal || false)
        }
      } catch (error) {
        Sentry.log(`Get bonus data failed: ${error}`)
      }
    })

  }))
  .actions((self) => ({

    claimPracticeChips: flow(function* (screenId: string) {
      try {
        self.isClaimingPracticeChips = true
        yield Api.claimPracticeChips()
        self.rootStore.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.SUCCESS,
          header: 'accountApi.practiceChipsClaimedHeader',
          message: 'accountApi.practiceChipsClaimedMessage'
        })
        yield self.getCashierData(screenId)
        self.isClaimingPracticeChips = false
      } catch (error) {
        Sentry.log(`Claim practice chips: ${error}`)
        if (error.code === 422095) {
          self.rootStore.ToasterStore.showDialog({
            id: screenId,
            status: DIALOG_STATE.FAILURE,
            header: 'accountApi.practiceChipsAlreadyClaimedHeader',
            message: 'accountApi.practiceChipsClaimedMessage',
            note: 'accountApi.practiceChipsAlreadyClaimedMessage'
          })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.practiceChipsClaimFailed' })
        }
        self.isClaimingPracticeChips = false
      }
    })

  }))
export default CashierStore
