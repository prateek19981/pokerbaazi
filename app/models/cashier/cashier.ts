import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogStateEnum, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { UserLoginType } from '../../services/account-api/network/api-types'
import { Sentry } from '@services'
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
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
    }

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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const payload = [
          { key: 'recalculate_coin_criteria', value: recalculateCoinCriteria }
        ]
        const data = yield Api.getCashierBalances(payload)
        self.isLoading = false
        self.isBalanceInitiallyFetched = true
        if (data.msg.response) {
          updateCashierBalance(data.msg.response.data)
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.isBalanceInitiallyFetched = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier balances failed: ${error}`)
      }
    })

    const claimPracticeChips = flow(function* (screenId: string) {
      try {
        self.isClaimingPracticeChips = true
        const result = yield Api.claimPracticeChips()
        showDialog(
          screenId,
          DialogStateEnum.SUCCESS,
          'accountApi.practiceChipsClaimedHeader',
          'accountApi.practiceChipsClaimedMessage'
        )
        yield getCashierData(screenId)
        self.isClaimingPracticeChips = false
      } catch (error) {
        Sentry.log(`Claim practice chips: ${error}`)
        if (error.code === 422095) {
          showDialog(
            screenId,
            DialogStateEnum.FAILURE,
            'accountApi.practiceChipsAlreadyClaimedHeader',
            'accountApi.practiceChipsAlreadyClaimedMessage',
            'accountApi.practiceChipsAlreadyClaimedNote'
          )
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.practiceChipsClaimFailed' })
        }
        self.isClaimingPracticeChips = false
      }
    })

    return { getCashierData, showDialog, claimPracticeChips, updateLoadingStatus }
  })
export default CashierStore
