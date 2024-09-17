import { ERROR_CODES } from '@baazi-games/js-api-services'
import { types, flow } from 'mobx-state-tree'
import { SNACKBAR_STATUS } from '@constants'
import { Api } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../extensions'

export const DeleteAccountUserModel = types
  .model('DeleteAccountUser')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    isSubmittingOTP: false
  }))
  .actions((self) => ({

    deleteAccountUser: flow(function *(screenId, payload: ObjectType) {
      try {
        self.isSubmittingOTP = true
        const response = yield Api.deleteAccountUser(payload)
        self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
        if (response.status) self.rootStore.AuthStore.logout()
        self.isSubmittingOTP = false
        // self.rootStore.ToasterStore.showSnackbar({
        //   id: screenId,
        //   status: SNACKBAR_STATUS.SUCCESS,
        //   error: 'accountApi.updateTwoStepVerificationStatusSuccess'
        // })
      } catch (error) {
        self.isSubmittingOTP = false
        if ([ERROR_CODES.INCORRECT_DELETE_ACCOUNT_OTP].includes(error.code)) {
          self.rootStore.OtpStore.setOtpError(true)
        } else {
          self.rootStore.OtpStore.toggleOTPDialog(screenId, false)
          self.rootStore.onApiError({ error, defaultError: '', sentryLogText: 'postUserAccountDelete' })
        }
      }
    })
  }))
