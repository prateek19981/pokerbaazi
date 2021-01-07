import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { ChangePasswordResponse, AuthType } from '../../services/account-api/network/api-types'
import { useStores } from '@models'

const ChangePasswordStore = types
  .model('ChangePasswordStore', {
    /* uuid: types.string,
    password: types.string,
    authType: types.string,
    authToken: types.string,
    firebaseId: types.string,
    fingerprintId: types.string,
    os: types.string,
    browserName: types.string,
    branchFingerprintId: types.string,
    screenSize: types.string, */
    passwordStatus: types.number,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: false,
    isStatusLoading: false,
    ispasswordUpdated: false
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }
    const setIsPasswordUpdated = (status: boolean) => {
      self.ispasswordUpdated = status
    }
    const getPasswordStatus = flow(function* (screenId: string) {
      try {
        self.isStatusLoading = true
        const resData = yield Api.getChangePasswordStatus()
        self.isStatusLoading = false
        self.passwordStatus = resData.msg.data.status
      } catch (error) {
        console.log("error", error)
        self.isStatusLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.changePasswordStatusFailed',
        })
        // console.log('account-api-invokes.getCashierBalances.failed')
      }
    })

    const changePassword = flow(function* (screenId: string, payload) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const reqParams = {
          ...payload,
          // uuid: 'workfromhome24',
          'auth_type': AuthType.Password,
          'fingerprint_id': 'jfdfldfjwor979809u',
          'branch_fingerprint_id': 'fdkfhdkfdkhfkdhfdhfkdf',
        }
        const data = yield Api.changePassword(reqParams)
        console.log("Data in success", data)
        self.isLoading = false
        self.ispasswordUpdated = true
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.changePasswordSuccess',
        })
      } catch (error) {
        self.isLoading = false
        switch (error.code) {
          case 422036 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            break
          case 422004 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.invalidNewPassword',
            })
            break
          case 422037 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.samePassword',
            })
            break
          default :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.changePasswordFailed',
            })
        }
        // console.log('account-api-invokes.getCashierBalances.failed')
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { changePassword, getPasswordStatus, clearRequests, removeRequest, showDialog, hideDialog, setIsPasswordUpdated }
  })
export default ChangePasswordStore
