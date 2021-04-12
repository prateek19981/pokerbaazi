import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogStateEnum, SnackbarModel, SnackbarStatusEnum } from '../constants'
import { AuthType } from '../../services/account-api/network/api-types'
import { Sentry } from '@services'

const ForgotPasswordStore = types
  .model('ForgotPasswordStore', {
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
    sendingOTP: true,
  }))
  .actions((self) => {

    const sendOtp = flow(function* (screenId: string, payload) {
      try {
        self.sendingOTP = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const response = yield Api.sendOtp(payload)
        self.sendingOTP = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = response
        return true
      } catch (error) {
        Sentry.log(JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
        }))
        if (error.code === 422006) {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.otpLimitExceeded',
          })
        } else if (error.code === 422002) {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.invalidEmail',
          })
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.resetOtpFailed' })
        }
        self.sendingOTP = false
        return false
      }
    })

    const resetPassword = flow(function* (screenId: string, payload) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const reqParams = {
          ...payload,
          'fingerprint_id': 'fingerprint_id'
        }
        const data = yield Api.forgotPassword(reqParams)
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        return true
      } catch (error) {
        self.isLoading = false
        Sentry.log(JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
        }))
        switch (error.code) {
          case 422006 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordWrongOtp',
            })
            break
          case 422037 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordSimilarPassword',
            })
            break
          case 423001 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordAccountBlocked',
            })
            break
          case 422000 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordUserNotFound',
            })
            break
          default :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.forgotPaswordFailed',
            })
        }
      }
      return false
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { sendOtp, resetPassword, clearRequests, removeRequest }
  })
export default ForgotPasswordStore
