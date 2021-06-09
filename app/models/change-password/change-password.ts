import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'

const ChangePasswordStore = types
  .model('ChangePasswordStore', {}).extend(withRootStore)
  .volatile(() => ({
    passwordStatus: 0,
    isPasswordStatusLoading: true,
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
    }

    const getPasswordStatus = flow(function* (screenId: string) {
      try {
        self.isPasswordStatusLoading = true
        const resData = yield Api.getChangePasswordStatus()
        self.isPasswordStatusLoading = false
        self.passwordStatus = resData.msg.data.status
      } catch (error) {
        const data = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.changePasswordStatusFailed',
        }
        self.isPasswordStatusLoading = false
        self.rootStore.ToasterStore.showSnackbar(data)
      }
    })

    const resetData = () => {
      self.isPasswordStatusLoading = true
    }

    return { getPasswordStatus, showDialog, resetData }
  })
export default ChangePasswordStore
