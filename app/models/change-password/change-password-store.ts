import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

export const ChangePasswordModel = types
  .model('ChangePassword')
  .extend(withRootStore)
  .volatile(() => ({
    passwordStatus: 0,
    isPasswordStatusLoading: true,
  }))
  .actions((self) => ({
    getPasswordStatus: flow(function* (screenId: string) {
      try {
        self.isPasswordStatusLoading = true
        const resData = yield Api.getChangePasswordStatus()
        self.isPasswordStatusLoading = false
        self.passwordStatus = resData.msg.data.status
      } catch (error) {
        const data = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.changePasswordStatusFailed',
        }
        self.isPasswordStatusLoading = false
        self.rootStore.ToasterStore.showSnackbar(data)
      }
    }),

    resetData: () => {
      self.isPasswordStatusLoading = true
    },

    updatePasswordStatus: (status = 0) => {
      self.passwordStatus = status
    }
  })
  )

export type ChangePasswordStoreType = typeof ChangePasswordModel.Type;
