import { types, flow } from 'mobx-state-tree'

import { TdsStore } from './tds-store'
import { formatNumber } from '../../services/account-api/utils'

import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS, DIALOG_STATE } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const WithDrawStore = types
  .model('WithDrawStore', {
    amount: types.string,
    tdsStore: TdsStore,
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
    isFraud: false
  }))
  .actions((self) => {
    // TODO: need to reset store on screen change and after post account-api-invokes call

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

    const showDialog = (screenId: string, status: DIALOG_STATE, header?: string, message?: string, note?: string, buttons?: any, style?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons, style })
    }

    const toggleTransferSuccessModal = (status = false, clearAmount = false): void => {
      self.isAmountTransferred = status
      if (clearAmount) {
        self.intAmount = 0
      }
    }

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
      self.rootStore.OtpStore.setOtpError(false)
      try {
        self.isWithdrawAmountLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
        const result = yield Api.withdrawAmount(payload)
        self.isWithdrawAmountLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
        const { msg } = result
        self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        /**
         * to save the error message to be used in catch block in case
         * of withdraw amount validation error
         */
        const { response } = msg
        // to open appropriate dialog on success
        if (response.data.status === 'approved') {
          showDialog(screenId, DIALOG_STATE.UPDATED)
        } else if (response.data.status === 'pending') {
          showDialog(screenId, DIALOG_STATE.REQUESTED)
        }
        self.isFraud = !!(response.data && response.data.is_fraud)
        if (isCommission && isTransfer) {
          toggleTransferSuccessModal(true)
        } else {
          self.intAmount = 0
          toggleWithdrawDoneStatus(true)
        }
        if (!isTransfer && !self.isFraud) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: 'accountApi.successWithdraw' })
        }
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.withdrawMoneyFailed',
        }
        // Show error dialog
        self.isWithdrawAmountLoading = false
        if (err.code === 422006) {
          self.rootStore.OtpStore.setOtpError(true)
        } else if (err.code === 422124) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpExpired'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else if (err.code === 422123) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpVerificationExceeded'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else {
          if (err.code === 422045) {
            snackbarData.error = 'accountApi.bankDetailFound'
          } else if (err.code === 422053) {
            snackbarData.error = 'accountApi.withdrawBalanceMismatch'
          }
          Sentry.log(`Withdraw money error: ${err}`)
          self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
        showDialog(screenId, DIALOG_STATE.FAILURE)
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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.postTransferAmountAtLeastFailed' })
      } else if (!isTransfer && self.intAmount < 100) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.postWithdrawAmountAtLeastFailed' })
      } else {
        try {
          self.isPostWithdrawAmountLoading = true
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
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
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
        } catch (error) {
          Sentry.log(`Post withdraw amount error:${error}`)
          // remove loader
          self.isPostWithdrawAmountLoading = false
          // Show error dialog
          // showDialog(screenId, DIALOG_STATE.FAILURE, 'Header', 'Here is some temporary message.')
          if (error.code === 422104) {
            const state = error.message
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.FAILURE,
              error: 'accountApi.belongToBannedState'
            }, { 'STATE_NAME': state })
          } else if (error.code === 422046) {
            if (error.message.includes('The amount may not be greater than 999999')) {
              self.rootStore.ToasterStore.showSnackbar({
                id: screenId,
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.postWithdrawMaxAmountFailed'
              })
            } else {
              self.rootStore.ToasterStore.showSnackbar({
                id: screenId,
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.postWithdrawAmountAtLeastFailed'
              })
            }
          } else if (error.code === 422050) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.postWithdrawAmountInsufficientFailed'
            })
          } else if (error.code === 422047) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.postWithdrawKycIncomplete'
            })
          } else if (error.code === 422052) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.noDepositYet'
            })
          } else {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.postWithdrawAmountFailed'
            })
          }
        }
      }
    })

    return {
      postWithdrawAmount,
      toggleKYCDialog,
      toggleTDSDialog,
      updateAmountToWithDraw,
      withdrawMoney,
      showDialog,
      toggleWithdrawDoneStatus,
      toggleTransferSuccessModal,
      toggleTransferConfirmDialog
    }
  })

export default WithDrawStore
