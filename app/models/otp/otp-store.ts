import { flow, types } from 'mobx-state-tree'

import { getCommonParams, OTPReader } from '@utils'
import { SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { Api, API_OK } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

const otpActions = (self) => ({
  setOTP: (otp: string) => {
    self.otp = otp
  },

  setEmailOTP: (otp: string) => {
    self.emailOtp = otp
  },

  setOtpError: (status = false): void => {
    self.otpError = status
  },

  setListenForOtp: (status = false): void => {
    self.listenForOtp = status
  },

  startListeningForOTP: () => {
    OTPReader.startListeningForOtp(self.setOTP)
  },

  stopListeningForOTP: () => {
    OTPReader.removeListener()
    self.otp = ''
  },

  toggleOTPDialog: (screenId: string, status = false): void => {
    self.isOTPDialogOpen = { ...self.isOTPDialogOpen, [screenId]: status }
    if (!status) {
      self.setOtpError(false)
      self.setListenForOtp(false)
    }
  },

  otpRequestStatus: (screenId: string, status = false): void => {
    self.isOtpRequesting = { ...self.isOtpRequesting, [screenId]: status }
  },

  /**
   * to request otp on mobile & email
   */
  requestOtp: flow(function *(screenId: string, payload = {}) {
    payload = { send_to: 'both', ...payload }

    try {
      self.startListeningForOTP()
      self.sendingOTP = true
      self.setListenForOtp(true)
      self.otpRequestStatus(screenId, false)
      const commonParams = yield getCommonParams()
      const response = yield Api.sendOtp({ ...payload, ...commonParams })
      self.showEmailOTPOption = !!response.msg.response?.data?.email
      self.toggleOTPDialog(screenId, true)
      self.sendingOTP = false
      const { kind } = response
      return kind === API_OK
    } catch (error) {
      self.rootStore.ToasterStore.showSnackbar(
        {
          status: SNACKBAR_STATUS.ERROR,
          error: error.message || ''
        },
        { translate: false, priority: ToasterPriority.HIGH }
      )
      self.toggleOTPDialog(screenId, false)
      self.sendingOTP = false
      self.setListenForOtp(false)
      return false
    }
  }),

  /**
   * to request delete account otp on mobile
   */
  deleteAccountOtp: flow(function *(screenId: string) {
    const payload = { 'otp_context': 'account_delete' }

    try {
      self.startListeningForOTP()
      self.sendingOTP = true
      self.setListenForOtp(true)
      self.otpRequestStatus(screenId, false)
      const response = yield Api.sendDeleteAccountOtp({ ...payload })
      self.toggleOTPDialog(screenId, true)
      self.sendingOTP = false
      const { kind } = response
      return kind === API_OK
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'deleteAccountSendOTP' })
      self.toggleOTPDialog(screenId, false)
      self.sendingOTP = false
      self.setListenForOtp(false)
      return false
    }
  }),

  clearOtpData: () => {
    self.isOTPDialogOpen = {}
    self.isOtpRequesting = {}
    self.otpError = false
    self.sendingOTP = false
    self.showEmailOTPOption = false
    self.listenForOtp = false
    self.otp = ''
    self.emailOtp = ''
  },
})

export const OtpModel = types
  .model('OtpStore')
  .extend(withRootStore)
  .actions(otpActions)
  .volatile(() => ({
    isOTPDialogOpen: {},
    isOtpRequesting: {},
    otpError: false,
    sendingOTP: false,
    showEmailOTPOption: false,
    listenForOtp: false,
    otp: '',
    emailOtp: ''
  }))
