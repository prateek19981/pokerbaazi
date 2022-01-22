import { types, flow } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

export const TwoFactorVerificationModel = types
  .model('TwoFactorVerification')
  .extend(withRootStore)
  .volatile(() => ({
    twoStepStatus: 0,
    otpError: false,
  })).actions((self) => ({

    /**
     *  Update otp error state
     */
    setOtpError: (status = false): void => {
      self.otpError = status
    }

  })).actions((self) => ({
    getTwoStepVerificationStatus: flow(function* () {
      try {
        const data = yield Api.getTwoStepVerificationStatus()
        self.twoStepStatus = data.status
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getTwoStepStatusFailed', sentryLogText: 'getTwoStepVerificationStatus' })
      }
    }),

    updateTwoStepVerificationStatus: flow(function* (screenId: string, payload, callback: ()=> void) {
      try {
        const reqParams = {
          ...payload
        }
        self.setOtpError(false)
        const data = yield Api.updateTwoStepVerificationStatus(reqParams)
        callback && callback()
        self.twoStepStatus = data.status === 'enabled' ? 2 : 0
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.updateTwoStepVerificationStatusSuccess',
        })
      } catch (error) {
        if ([ERROR_CODES.OTP_INCORRECT, ERROR_CODES.OTP_EXPIRED, ERROR_CODES.OTP_LIMIT_EXCEED].includes(error.code)) {
          self.setOtpError(true)
        } else {
          callback && callback()
        }
        self.rootStore.showApiError({ error, defaultError: 'updateTwoStepVerificationStatusFailed', sentryLogText: 'updateTwoStepVerificationStatus' })
      }
    })
  }))
