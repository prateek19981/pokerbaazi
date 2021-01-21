import { types, flow, clone } from 'mobx-state-tree'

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
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    personalInformation: {
      email: '',
      emailVerified: 0,
      mobile: 0,
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      docUpdatedDate: '',
      facebookId: '',
      googleId: '',
    },
    addressProof: {
      documents: {
        documentType: '',
        documentNumber: 0,
        verificationStatus: 0,
        docUpdatedDate: '',
      },
      address: {
        addressFirst: '',
        addressSecond: '',
        city: '',
        state: '',
        country: '',
        pinCode: '',
        verificationStatus: 0,
        docUpdatedDate: '',
      },
    },
    panCard: {
      panNumber: '',
      verificationStatus: 0,
      docUpdatedDate: '',
    },
    account: {
      accountHolderName: '',
      accountType: '',
      accountNumber: '',
      verificationStatus: '',
      bankName: '',
      branchName: '',
      ifscCode: '',
      docUpdatedDate: '',
    },
    kycRemainingStep: 0,
    supportedDocuments: [],
    isLoadingProfileDetails: true,
    isLoadingKYCDetails: false,
    isUpdatingProfileDetails: false,
  }))
  .actions((self) => {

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
    }

    /**
     *  fetches user personal info along with other profile screen data
     */
    const getProfileDetails = flow(function* (screenId: string, details) {
      try {
        self.isLoadingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const params = { key: 'info_params', value: details }
        const data = yield Api.getProfileDetails(params)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        updateUserDetail(data.msg)
        self.isLoadingProfileDetails = false
      } catch (error) {
        self.isLoadingProfileDetails = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getProfileDetailsFailed',
        })
      }
    })

    const getKycRemainingSteps = flow(function* (screenId: string) {
      try {
        self.isLoadingKYCDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.getKycStatus()
        self.isLoadingKYCDetails = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        self.kycRemainingStep = data.msg
      } catch (error) {
        self.isLoadingKYCDetails = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getKycRemainingStepsFailed',
        })
      }
    })

    /**
     *  update user personal info along with other profile screen data
     */
    const updateProfileDetails = flow(function* (screenId: string, gender: string) {
      try {
        self.isUpdatingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const payload = { gender }
        const data = yield Api.postProfileDetails(payload)
        self.personalInformation = { ...self.personalInformation, ...payload }
        self.isUpdatingProfileDetails = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.updateProfileDetailsSuccess',
        })
      } catch (error) {
        self.isUpdatingProfileDetails = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateProfileDetailsFailed',
        })
      }
    })

    const clearData = () => {
      // self.personalInformation = {
      //   email: '',
      //   emailVerified: 0,
      //   mobile: 0,
      //   firstName: '',
      //   lastName: '',
      //   dateOfBirth: '',
      //   gender: '',
      //   docUpdatedDate: '',
      //   facebookId: '',
      //   googleId: '',
      // }
      //
      // self.addressProof = {
      //   documents: {
      //     documentType: '',
      //     documentNumber: 0,
      //     verificationStatus: 0,
      //     docUpdatedDate: '',
      //   },
      //   address: {
      //     addressFirst: '',
      //     addressSecond: '',
      //     city: '',
      //     state: '',
      //     country: '',
      //     pinCode: '',
      //     verificationStatus: 0,
      //     docUpdatedDate: '',
      //   },
      // }
      self.isLoadingProfileDetails = true
    }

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
      clearRequests,
      removeRequest,
      clearData
    }
  })

export default UserStore
