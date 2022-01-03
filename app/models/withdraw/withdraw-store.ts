import { types, flow } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { formatNumber } from '@utils'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { TdsStore } from './tds-store'

const limits = types.model({
  coinsGeneratedMin: types.number, // min withdraw limit
  coinsGeneratedMax: types.number, // max withdraw limit
  limit: types.number, // withdraw limit
})
export const WithdrawModel = types
  .model('WithDrawStore', {
    amount: types.string,
    tdsStore: TdsStore,
    withdrawLimits: types.array(limits),
  }).extend(withRootStore)
  .volatile(() => ({
    isKYCDialogOpen: false,
    isTDSDialogOpen: false,
    isTransferConfirmDialogOpen: false,
    isWithdrawAmountLoading: false,
    isPostWithdrawAmountLoading: false,
    intAmount: 0,
    withdrawDone: false,
    isAmountTransferred: false,
    isFraud: false,
    perTransactionAmountLimit: 0,
    dailyTransactionAmountLimit: 0,
    dailyTransactionAmountLimitUsed: 0,
    perTransactionAmountLimitCommission: 0,
    dailyTransactionAmountLimitCommission: 0,
    dailyTransactionAmountLimitUsedCommission: 0,
    showCashierRAFPopup: false,
    lastWithdrawTxnId: null,
    withdrawProcessedBy: ''
  }))
  .actions((self) => {
    // TODO: need to reset store on screen change and after post account-api-invokes call

    const toggleShowCashierRAFPopUp = (status: boolean) => {
      self.showCashierRAFPopup = status
    }

    const toggleKYCDialog = (status = false): void => {
      self.isKYCDialogOpen = status
    }

    const toggleTDSDialog = (status = false): void => {
      self.isTDSDialogOpen = status
    }

    const toggleTransferConfirmDialog = (status = false): void => {
      self.isTransferConfirmDialogOpen = status
    }

    const toggleWithdrawDoneStatus = (status = false): void => {
      self.withdrawDone = status
    }

    const toggleTransferSuccessModal = (status = false, clearAmount = false): void => {
      self.isAmountTransferred = status
      if (clearAmount) {
        self.intAmount = 0
      }
    }

    const updateWithdrawLimits = (data): void => {
      self.perTransactionAmountLimit = data.per_transaction_amount_limit
      self.dailyTransactionAmountLimit = data.daily_transaction_amount_limit
      self.dailyTransactionAmountLimitUsed = data.daily_transaction_amount_limit_used
      self.withdrawLimits = data.withdrawLimits
      self.perTransactionAmountLimitCommission = data.commisionLimits.per_transaction_amount_limit_commision
      self.dailyTransactionAmountLimitCommission = data.commisionLimits.daily_transaction_amount_limit_commision
      self.dailyTransactionAmountLimitUsedCommission = data.commisionLimits.daily_transaction_amount_limit_used_commision
      self.withdrawProcessedBy = data.withdraw_processed_by
    }
    const getWithdrawLimits = flow(function* (screenId: string) {
      try {
        const result = yield Api.withdrawLimits()
        updateWithdrawLimits(result.msg.response.data)
      } catch (error) {
        console.log(error)
      }
    })

    /** account-api-invokes call for withdraw money */
    const withdrawMoney = flow(function* (screenId: string, otp, isCommission = false, isTransfer = false) {
      const payload = {
        'amount': self.intAmount,
        'type': isCommission ? 'commission' : 'cash',
        'txn_type': isTransfer ? 'transfer' : 'withdraw',
      }
      if (!isTransfer) {
        payload['otp'] = otp
      }
      // to hold the error message which is to be used in catch block
      toggleWithdrawDoneStatus(false)
      toggleShowCashierRAFPopUp(false)
      self.rootStore.OtpStore.setOtpError(false)
      try {
        self.isWithdrawAmountLoading = true
        const result = yield Api.withdrawAmount(payload)
        self.isWithdrawAmountLoading = false
        const { msg } = result
        self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        /**
         * to save the error message to be used in catch block in case
         * of withdraw amount validation error
         */
        const { response } = msg
        // to open appropriate dialog on success
        // if (response.data.status === 'approved') {
        // } else if (response.data.status === 'pending') {
        // }
        self.isFraud = !!(response.data && response.data.is_fraud)
        self.lastWithdrawTxnId = response.data && response.data.ref_no
        if (isCommission && isTransfer) {
          toggleTransferSuccessModal(true)
        } else {
          self.intAmount = 0
          toggleWithdrawDoneStatus(true)
        }
        if (!isTransfer && !self.isFraud) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.SUCCESS,
            error: 'accountApi.successWithdraw',
          })
        }
      } catch (error) {
        if ([422006, 422124, 422123].includes(error?.code)) {
          self.rootStore.OtpStore.setOtpError(true)
        } else {
          self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        }
        if (error.code !== 422006) {
          self.rootStore.showApiError({ error, defaultError: 'withdrawMoneyFailed', sentryLogText: 'withdrawAmount' })
        }
        self.isWithdrawAmountLoading = false
      }
    })

    const updateAmountToWithDraw = (value = ''): void => {
      const transformedString = value.split(',').join('')
      const strToNum = parseInt(transformedString)
      const num = isNaN(strToNum) ? 0 : strToNum
      self.intAmount = num
      self.amount = formatNumber(num)
    }

    /**
     * make post withdraw check account-api-invokes call
     */
    const postWithdrawAmount = flow(function* (screenId: string, isCommission = false, isTransfer = false) {
      const payload = {
        'amount': self.intAmount,
        'type': isCommission ? 'commission' : 'cash',
        'txn_type': isTransfer ? 'transfer' : 'withdraw',
      }
      if (isTransfer && self.intAmount < 1) {
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.postTransferAmountAtLeastFailed',
        })
      } else if (!isTransfer && self.intAmount < 100) {
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.postWithdrawAmountAtLeastFailed',
        })
      } else {
        try {
          self.isPostWithdrawAmountLoading = true
          const result = yield Api.postWithdrawAmount(payload)
          const { msg } = result
          if (isCommission && isTransfer) {
            toggleTransferConfirmDialog(true)
          } else {
            toggleTDSDialog(true)
          }

          // if (tdsRequired) {
          // toggleTDSDialog(true)
          // } else {
          //   otpRequestStatus(screenId, true)
          //   // toggleOTPDialog(screenId, true)
          // }
          self.tdsStore.updateTdsDetails(msg)
          self.amount = ''
          // remove loader
          self.isPostWithdrawAmountLoading = false
        } catch (error) {
          self.isPostWithdrawAmountLoading = false
          self.rootStore.showApiError({
            error,
            defaultError: 'postWithdrawAmountFailed',
            sentryLogText: 'postWithdrawAmount',
          })
        }
      }
    })

    return {
      postWithdrawAmount,
      toggleKYCDialog,
      toggleTDSDialog,
      updateAmountToWithDraw,
      withdrawMoney,
      toggleWithdrawDoneStatus,
      toggleTransferSuccessModal,
      toggleTransferConfirmDialog,
      toggleShowCashierRAFPopUp,
      getWithdrawLimits,
    }
  })

export type WithDrawStoreType = typeof WithdrawModel.Type;
