import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { DialogStateEnum, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'
import { API_OK } from '../../services/account-api/network/api-constants'

const OtpStore = types
  .model('OtpStore', {}).extend(withRootStore)
  .volatile(() => ({
    isOTPDialogOpen: {},
    isOtpRequesting: {},
    otpError: false,
    sendingOTP: false,
    listenForOtp: false,
  }))
  .actions((self) => {
    // to set otp error state
    const setOtpError = (status = false): void => {
      self.otpError = status
    }

    const setListenForOtp = (status = false): void => {
      self.listenForOtp = status
    }

    const toggleOTPDialog = (screenId: string, status = false): void => {
      self.isOTPDialogOpen = { ...self.isOTPDialogOpen, [screenId]: status }
      if (!status) {
        setOtpError(false)
        setListenForOtp(false)
      }
    }

    const otpRequestStatus = (screenId: string, status = false): void => {
      self.isOtpRequesting = { ...self.isOtpRequesting, [screenId]: status }
    }

    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
    }

    /**
     * to request otp on mobile & email
     */

    const requestOtp = flow(function* (screenId: string, payload = {}) {
      // withdraw/change-pwd/reset-pwd/2fa/app-download/register/login
      payload = { 'send_to': 'both', ...payload }

      try {
        self.sendingOTP = true
        setListenForOtp(true)
        otpRequestStatus(screenId, false)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const response = yield Api.sendOtp(payload)
        toggleOTPDialog(screenId, true)
        self.sendingOTP = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { kind } = response
        return kind === API_OK
      } catch (error) {
        Sentry.log(`Request Otp for withdrawal: ${JSON.stringify({ error })}`)
        if (error.code === 422006) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.otpLimitExceeded',
          })
        } else if (error.code === 422002) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.invalidEmail',
          })
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.requestOtpFailed',
          })
          showDialog(screenId, DialogStateEnum.FAILURE)
        }
        toggleOTPDialog(screenId, false)
        self.sendingOTP = false
        setListenForOtp(false)
        return false
      }
    })

    return {
      toggleOTPDialog,
      setOtpError,
      requestOtp,
      showDialog,
      setListenForOtp
    }
  })

export default OtpStore
