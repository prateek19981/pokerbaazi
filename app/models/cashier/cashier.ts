import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, DialogStateEnum, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { UserLoginType } from '../../services/account-api/network/api-types'
import { Sentry } from '@services'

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
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: false,
    isClaimingPracticeChips: false
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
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
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const payload = [
          { key: 'recalculate_coin_criteria', value: recalculateCoinCriteria }
        ]
        const data = yield Api.getCashierBalances(payload)
        self.isLoading = false
        if (data.msg.response) {
          updateCashierBalance(data.msg.response.data)
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        }
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier balances failed: ${JSON.stringify({ error })}`)
        // console.log('account-api-invokes.getCashierBalances.failed')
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
        Sentry.log(`Claim practice chips: ${JSON.stringify({ error })}`)
        if (error.code === 422095) {
          showDialog(
            screenId,
            DialogStateEnum.FAILURE,
            'accountApi.practiceChipsAlreadyClaimedHeader',
            'accountApi.practiceChipsAlreadyClaimedMessage',
            'accountApi.practiceChipsAlreadyClaimedNote'
          )
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.practiceChipsClaimFailed' })
        }
        self.isClaimingPracticeChips = false
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { getCashierData, clearRequests, removeRequest, showDialog, hideDialog, claimPracticeChips, updateLoadingStatus }
  })
export default CashierStore
