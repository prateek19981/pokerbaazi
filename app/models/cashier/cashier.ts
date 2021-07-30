import { types, flow } from 'mobx-state-tree'

import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

const CashierStore = types
  .model('CashierStore', {
    bonus: types.number,
    totalBalance: types.number,
    lockedAmount: types.number,
    rewardPoints: types.number,
    practiceChips: types.number,
    availableLimit: types.number,
    minimumDeposit: types.number,
    isPracticeChipsClaimed: types.boolean,
    withdrawableAmount: types.number,
    commission: types.number,
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
    isClaimingPracticeChips: false,
    isBalanceInitiallyFetched: false
  }))
  .actions((self) => {
    const updateLoadingStatus = (status: boolean) => {
      self.isLoading = status
    }

    const updateCashierBalance = (balances) => {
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
    }

    const getCashierData = flow(function* (screenId: string, recalculateCoinCriteria = false) {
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
          updateCashierBalance(data.msg.response.data)
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.isBalanceInitiallyFetched = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier balances failed: ${error}`)
      }
    })

    const claimPracticeChips = flow(function* (screenId: string) {
      try {
        self.isClaimingPracticeChips = true
        yield Api.claimPracticeChips()
        self.rootStore.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.SUCCESS,
          header: 'accountApi.practiceChipsClaimedHeader',
          message: 'accountApi.practiceChipsClaimedMessage'
        })
        yield getCashierData(screenId)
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

    return { getCashierData, claimPracticeChips, updateLoadingStatus }
  })
export default CashierStore
