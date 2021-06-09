import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'

const ForgotPasswordStore = types
  .model('ForgotPasswordStore', {}).extend(withRootStore)
  .volatile(() => ({
    sendingOTP: true,
  }))
  .actions((self) => {

    const sendOtp = flow(function* (screenId: string, payload) {
      try {
        self.sendingOTP = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const response = yield Api.sendOtp(payload)
        self.sendingOTP = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = response
        return true
      } catch (error) {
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
            error: 'accountApi.resetOtpFailed',
          })
        }
        self.sendingOTP = false
        return false
      }
    })

    return { sendOtp }
  })
export default ForgotPasswordStore
