import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'
import { API_OK } from '../../services/account-api/network/api-constants'
import { OTPReader } from '@utils'

const OtpStore = types
  .model('OtpStore', {}).extend(withRootStore)
  .volatile(() => ({
    isOTPDialogOpen: {},
    isOtpRequesting: {},
    otpError: false,
    sendingOTP: false,
    showEmailOTPOption: false,
    listenForOtp: false,
    otp: '',
    isListenForOtp: false,
  }))
  .actions((self) => ({
    setOTP: (otp: string) => {
      self.otp = otp
    },
  }))
  .actions((self) => ({
    addListenForOTP: () => {
      !self.isListenForOtp && OTPReader.startListeningForOtp(self.setOTP)
      self.isListenForOtp = true
    },
    removeListenForOTP: () => {
      OTPReader.removeListener()
      self.isListenForOtp = false
      self.otp = ''
    },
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

    /**
     * to request otp on mobile & email
     */

    const requestOtp = flow(function* (screenId: string, payload = {}) {
      // withdraw/change-pwd/reset-pwd/2fa/app-download/register/login
      payload = { 'send_to': 'both', ...payload }

      try {
        self.addListenForOTP()
        self.sendingOTP = true
        setListenForOtp(true)
        otpRequestStatus(screenId, false)
        const response = yield Api.sendOtp(payload)
        if (response.msg.response?.data?.email) {
          self.showEmailOTPOption = true
        } else {
          self.showEmailOTPOption = false
        }
        toggleOTPDialog(screenId, true)
        self.sendingOTP = false
        const { kind } = response
        return kind === API_OK
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'requestOtpFailed', sentryLogText: 'sendOtp' })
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
      setListenForOtp,
    }
  })

export default OtpStore
