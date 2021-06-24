import { types, getRoot, flow } from 'mobx-state-tree'

import { TdsStore } from './tds-store'
import { formatNumber } from '../../services/account-api/utils'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum, DialogStateEnum, typeOfDialogStatus } from '../constants'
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
    openTranferConfirmDialog: false,
    isWithdrawAmoutLoading: false,
    isPostWithdrawAmoutLoading: false,
    intAmount: 0,
    withdrawDone: false,
    isAmountTransfered: false,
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

    const toggleTranferConfirmDialog = (status = false): void => {
      self.openTranferConfirmDialog = status
    }

    const toggleWithdrawDoneStatus = (status = false): void => {
      self.withdrawDone = status
    }

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any, style?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons, style })
    }

    const toggleTransferSuccessModal = (status = false, clearAmount = false): void => {
      self.isAmountTransfered = status
      if (clearAmount) {
        self.intAmount = 0
      }
    }

    /** account-api-invokes call for withdraw money */
    const withdrawMoney = flow(function* (screenId: string, otp, isCommision = false, isTransfer = false) {
      const payload = {
        'amount': self.intAmount,
        'type': isCommision ? 'commission' : 'cash',
        'txn_type': isTransfer ? 'transfer' : 'withdraw',
      }
      if (!isTransfer) {
        payload['otp'] = otp
      }
      // to hold the error message which is to be used in catch block
      let err = ''
      toggleWithdrawDoneStatus(false)
      self.rootStore.OtpStore.setOtpError(false)
      try {
        self.isWithdrawAmoutLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const result = yield Api.withdrawAmount(payload)
        self.isWithdrawAmoutLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = result
        self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        /**
         * to save the error message to be used in catch block in case
         * of withdraw amount validation error
         */
        if (msg.error && msg.error[0].code === 422046) {
          err = msg.error[0].message
        }
        const { response } = msg
        // to open appropriate dialog on success
        if (response.data.status === 'approved') {
          showDialog(screenId, DialogStateEnum.UPDATED)
        } else if (response.data.status === 'pending') {
          showDialog(screenId, DialogStateEnum.REQUESTED)
        }
        self.isFraud = !!(response.data && response.data.is_fraud)
        if (isCommision && isTransfer) {
          toggleTransferSuccessModal(true)
        } else {
          self.intAmount = 0
          toggleWithdrawDoneStatus(true)
        }
        if (!isTransfer && !self.isFraud) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: 'accountApi.successWithdraw' })
        }
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.withdrawMoneyFailed',
        }
        // Show error dialog
        self.isWithdrawAmoutLoading = false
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
        showDialog(screenId, DialogStateEnum.FAILURE)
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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.postTransferAmountAtleastFailed' })
      } else if (!isTransfer && self.intAmount < 100) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.postWithdrawAmountAtleastFailed' })
      } else {
        try {
          self.isPostWithdrawAmoutLoading = true
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
          const result = yield Api.postWithdrawAmount(payload)
          const { msg } = result
          const { tdsRequired = false } = msg
          if (isCommission && isTransfer) {
            toggleTranferConfirmDialog(true)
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
          self.isPostWithdrawAmoutLoading = false
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        } catch (error) {
          Sentry.log(`Post withdraw amount error:${error}`)
          // remove loader
          self.isPostWithdrawAmoutLoading = false
          // Show error dialog
          // showDialog(screenId, DIALOG_STATE.FAILURE, 'Header', 'Here is some temporary message.')
          if (error.code === 422046) {
            if (error.message.includes('The amount may not be greater than 999999')) {
              self.rootStore.ToasterStore.showSnackbar({
                id: screenId,
                status: SnackbarStatusEnum.ERROR,
                error: 'accountApi.postWithdrawMaxAmountFailed'
              })
            } else {
              self.rootStore.ToasterStore.showSnackbar({
                id: screenId,
                status: SnackbarStatusEnum.ERROR,
                error: 'accountApi.postWithdrawAmountAtleastFailed'
              })
            }
          } else if (error.code === 422050) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.postWithdrawAmountInsufficientFailed'
            })
          } else if (error.code === 422047) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.postWithdrawKycIncomplete'
            })
          } else if (error.code === 422052) {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.noDepositYet'
            })
          } else {
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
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
      toggleTranferConfirmDialog
    }
  })

export default WithDrawStore
