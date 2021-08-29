import { types, flow } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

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
    getTwoStepVerificationStatus: flow(function* (screenId: string) {
      try {
        const data = yield Api.getTwoStepVerificationStatus()
        self.twoStepStatus = data.status
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getTwoStepStatusFailed',
        }
        Sentry.log(`Get two step verification status: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    updateTwoStepVerificationStatus: flow(function* (screenId: string, payload, callback: Function) {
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
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.updateTwoStepVerificationStatusFailed',
        }
        if (error.code === 422006) {
          self.setOtpError(true)
        } else if (error.code === 422124) {
          self.setOtpError(true)
          snackbarData.error = 'accountApi.otpExpired'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else if (error.code === 422123) {
          self.setOtpError(true)
          snackbarData.error = 'accountApi.otpVerificationExceeded'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else {
          callback && callback()
          Sentry.log(`Update two step verification status: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })
  }))
