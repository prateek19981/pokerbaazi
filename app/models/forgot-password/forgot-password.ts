import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogStateEnum, SnackbarStatusEnum } from '../constants'
import { AuthType } from '../../services/account-api/network/api-types'
import { withRootStore } from '../../models/extensions/with-root-store'

const ForgotPasswordStore = types
  .model('ForgotPasswordStore', {
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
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
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.resetOtpFailed' })
        }
        self.sendingOTP = false
        return false
      }
    })

    const resetPassword = flow(function* (screenId: string, payload) {
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const reqParams = {
          ...payload,
          'fingerprint_id': 'fingerprint_id'
        }
        const data = yield Api.forgotPassword(reqParams)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        return true
      } catch (error) {
        self.isLoading = false
        switch (error.code) {
          case 422006 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordWrongOtp',
            })
            break
          case 422037 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordSimilarPassword',
            })
            break
          case 423001 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordAccountBlocked',
            })
            break
          case 422000 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordUserNotFound',
            })
            break
          default :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordFailed',
            })
        }
      }
      return false
    })

    return { sendOtp, resetPassword }
  })
export default ForgotPasswordStore
