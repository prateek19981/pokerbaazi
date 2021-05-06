import { types, flow } from 'mobx-state-tree'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { Sentry } from '@services'

const TwoFactorStore = types.model('TwoFactorModel', {
  snackbars: types.map(SnackbarModel),
}).volatile(() => ({
  twoStepStatus: 0,
  otpError: false,
})).actions((self) => {

  const getTwoStepVerificationStatus = flow(function* (screenId: string) {
    try {
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
      const data = yield Api.getTwoStepVerificationStatus()
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
      self.twoStepStatus = data.status
    } catch (error) {
      const snackbarData = {
        id: screenId,
        status: SnackbarStatusEnum.ERROR,
        error: 'accountApi.getTwoStepStatusFailed',
      }
      Sentry.log(`Get two step verification status: ${JSON.stringify({ error: snackbarData })}`)
      self.snackbars.put(snackbarData)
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
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      const reqParams = {
        ...payload
      }
      setOtpError(false)
      const data = yield Api.updateTwoStepVerificationStatus(reqParams)
      callback && callback()
      self.twoStepStatus = data.status === 'enabled' ? 2 : 0
      self.snackbars.put({
        id: screenId,
        status: SnackbarStatusEnum.SUCCESS,
        error: 'accountApi.updateTwoStepVerificationStatusSuccess',
      })
    } catch (error) {
      if (error.code === 422006) {
        setOtpError(true)
      } else {
        callback && callback()
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateTwoStepVerificationStatusFailed',
        }
        Sentry.log(`Update two step verification status: ${JSON.stringify({ error: snackbarData })}`)
        self.snackbars.put(snackbarData)
      }
    }
  })

  const clearRequests = () => {
    self.snackbars.clear()
  }

  const removeRequest = (id: string) => {
    self.snackbars.delete(id)
  }

  return {
    getTwoStepVerificationStatus,
    updateTwoStepVerificationStatus,
    clearRequests,
    removeRequest
  }

})

export default TwoFactorStore
