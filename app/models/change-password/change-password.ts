import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { ChangePasswordResponse, AuthType } from '../../services/account-api/network/api-types'
import { Sentry } from '@services'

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
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    passwordStatus: 0,
    isLoading: false,
    isPasswordStatusLoading: true,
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
        Sentry.log(JSON.stringify({ data }))
        self.isPasswordStatusLoading = false
        self.snackbars.put(data)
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
        self.isLoading = false
        setIsPasswordUpdated(true)
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.changePasswordSuccess',
        })
      } catch (error) {
        self.isLoading = false
        Sentry.log(JSON.stringify({
          id: screenId,
          status: SnackbarStatusEnum.ERROR
        }))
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
      }
    })

    const resetData = () => {
      self.isPasswordStatusLoading = true
    }

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { changePassword, getPasswordStatus, clearRequests, removeRequest, showDialog, hideDialog, setIsPasswordUpdated, resetData }
  })
export default ChangePasswordStore
