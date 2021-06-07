import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { ChangePasswordResponse, AuthType } from '../../services/account-api/network/api-types'
import { Sentry } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'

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
  }).extend(withRootStore)
  .volatile(() => ({
    passwordStatus: 0,
    isLoading: false,
    isPasswordStatusLoading: true,
    ispasswordUpdated: false
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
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
        self.isPasswordStatusLoading = false
        self.rootStore.ToasterStore.showSnackbar(data)
      }
    })

    const changePassword = flow(function* (screenId: string, payload) {
      const { toggleOTPDialog } = self.rootStore.WithDrawStore
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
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
        toggleOTPDialog(screenId, false)
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.changePasswordSuccess',
        })
        self.rootStore.AuthDetails.logout()
      } catch (error) {
        self.isLoading = false
        toggleOTPDialog(screenId, false)
        switch (error.code) {
          case 422036 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            break
          case 422004 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.invalidNewPassword',
            })
            break
          case 422037 :
            self.rootStore.ToasterStore.showSnackbar({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.samePassword',
            })
            break
          default :
            self.rootStore.ToasterStore.showSnackbar({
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

    return { changePassword, getPasswordStatus, showDialog, setIsPasswordUpdated, resetData }
  })
export default ChangePasswordStore
