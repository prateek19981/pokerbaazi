import { types, flow } from 'mobx-state-tree'

import ApiService from '../../services/account-api/network/api-service'
import { Api } from '../../services/account-api/network/api'
import {
  PersonalInformation,
  AddressProof,
  Account,
  PanCard,
  SupportedDocuments,
} from './user-detail'
import { UserStoreData } from './index'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
const SupportedDocumentsArray = types.array(SupportedDocuments)

const UserStore = types
  .model('UserDetailsStore', {
    personalInformation: types.maybeNull(PersonalInformation),
    addressProof: types.maybeNull(AddressProof),
    panCard: types.maybeNull(PanCard),
    account: types.maybeNull(Account),
    kycRemainingStep: types.number,
    supportedDocuments: types.maybeNull(SupportedDocumentsArray),
    authToken: types.string,
    isAuthenticated: types.boolean,
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoadingProfileDetails: false,
    isLoadingKYCDetails: false,
    isUpdatingProfileDetails: false
  }))
  .actions((self) => {
    /**
     * reset the values to default value
     */
    const resetStore = () => {
      self.authToken = ''
      self.isAuthenticated = false
    }

    /**
     * set user authentication
     * @param status
     */
    const setAuthenticated = (status) => {
      self.isAuthenticated = status
      if (!status) {
        ApiService.getInstance().updateAuthToken('')
        resetStore()
      }
    }

    /**
     * Set the authToken
     * @param authToken
     */
    const setAuthToken = (authToken: string) => {
      self.authToken = authToken
      ApiService.getInstance().updateAuthToken(authToken)
    }

    /**
     *
     * updates the model based on the data received in account-api-invokes response
     */
    const updateUserDetail = (data) => {
      const {
        personalInformation,
        addressProof,
        panCard,
        account,
        supportedDocuments,
      } = data
      if (personalInformation) {
        self.personalInformation = personalInformation
      }
      if (addressProof) {
        self.addressProof = addressProof
      }
      if (panCard) {
        self.panCard = panCard
      }
      if (account) {
        self.account = account
      }
      if (supportedDocuments) {
        self.supportedDocuments = supportedDocuments
      }
      console.log(self)
    }

    /**
     *  fetches user personal info along with other profile screen data
     */
    const getProfileDetails = flow(function* (screenId: string, details) {
      try {
        self.isLoadingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const params = { key: 'info_params', value: details }
        const data = yield Api.getProfileDetails(params)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        updateUserDetail(data.msg)
        self.isLoadingProfileDetails = false
      } catch (error) {
        console.log(error)
        self.isLoadingProfileDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getProfileDetailsFailed' })
      }
    })

    const getKycRemainingSteps = flow(function* (screenId: string) {
      try {
        self.isLoadingKYCDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getKycStatus()
        self.isLoadingKYCDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        self.kycRemainingStep = data.msg
      } catch (error) {
        self.isLoadingKYCDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getKycRemainingStepsFailed' })
        // console.log('account-api-invokes.getKycRemainingSteps.failed')
      }
    })

    /**
     *  update user personal info along with other profile screen data
     */
    const updateProfileDetails = flow(function* (screenId: string, details: any) {
      try {
        self.isUpdatingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const payload = details
        const data = yield Api.postProfileDetails(payload)
        self.isUpdatingProfileDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: 'accountApi.updateProfileDetailsSuccess' })
      } catch (error) {
        self.isUpdatingProfileDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.updateProfileDetailsFailed' })
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      getProfileDetails,
      getKycRemainingSteps,
      updateProfileDetails,
      setAuthToken,
      setAuthenticated,
      clearRequests,
      removeRequest
    }
  })

export default UserStore
