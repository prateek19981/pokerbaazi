import { types, flow } from 'mobx-state-tree'
import { SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const TwoFactorStore = types.model('TwoFactorModel', {
}).extend(withRootStore).volatile(() => ({
  twoStepStatus: 0,
  otpError: false,
})).actions((self) => {

  const getTwoStepVerificationStatus = flow(function* (screenId: string) {
    try {
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
      const data = yield Api.getTwoStepVerificationStatus()
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
      self.twoStepStatus = data.status
    } catch (error) {
      const snackbarData = {
        id: screenId,
        status: SnackbarStatusEnum.ERROR,
        error: 'accountApi.getTwoStepStatusFailed',
      }
      Sentry.log(`Get two step verification status: ${{ error: snackbarData }}`)
      self.rootStore.ToasterStore.showSnackbar(snackbarData)
    }
  })

  /**
   *  Update otp error state
   */
  const setOtpError = (status = false): void => {
    self.otpError = status
  }

  const updateTwoStepVerificationStatus = flow(function* (screenId: string, payload, callback: Function) {
    try {
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      const reqParams = {
        ...payload
      }
      setOtpError(false)
      const data = yield Api.updateTwoStepVerificationStatus(reqParams)
      callback && callback()
      self.twoStepStatus = data.status === 'enabled' ? 2 : 0
      self.rootStore.ToasterStore.showSnackbar({
        id: screenId,
        status: SnackbarStatusEnum.SUCCESS,
        error: 'accountApi.updateTwoStepVerificationStatusSuccess',
      })
    } catch (error) {
      const snackbarData = {
        id: screenId,
        status: SnackbarStatusEnum.ERROR,
        error: 'accountApi.updateTwoStepVerificationStatusFailed',
      }
      if (error.code === 422006) {
        setOtpError(true)
      } else if (error.code === 422124) {
        setOtpError(true)
        snackbarData.error = 'accountApi.otpExpired'
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      } else if (error.code === 422123) {
        setOtpError(true)
        snackbarData.error = 'accountApi.otpVerificationExceeded'
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      } else {
        callback && callback()
        Sentry.log(`Update two step verification status: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }
  })

  return {
    getTwoStepVerificationStatus,
    updateTwoStepVerificationStatus,
  }

})

export default TwoFactorStore
