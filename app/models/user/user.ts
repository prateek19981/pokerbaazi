import { types, flow, getParent } from 'mobx-state-tree'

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
import { RootStore } from '../root-store/root-store'
import { withEnvironment } from '../extensions/with-environment'
import { SETTINGS_OPTIONS } from '../poker-tables/poker-table-main'

const SupportedDocumentsArray = types.array(SupportedDocuments)

const UserStore = types
  .model('UserDetailsStore', {
    snackbars: types.map(SnackbarModel),
  })
  .extend(withEnvironment)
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
      avatarImg: 'avatar-1'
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
    kycUrl: {
      url: '',
      expiredOn: '',
      message: ''
    },
    kycStatus: true,
    kycRemainingSteps: {
      kycRemainingStep: 0,
      kycStepStatus: '',
      documentNo: '',
      message: '',
      activeMethod: '',
      addressDocuments: []
    },
    uploadUrls: {
      frontUrl: '',
      backUrl: ''
    },
    supportedDocuments: [],
    isLoadingProfileDetails: true,
    isLoadingKYCDetails: false,
    isUpdatingProfileDetails: false,
    otpError: false,
  }))
  .actions((self) => {

    /**
     *
     * Updates the model based on the data received in account-api-invokes response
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
     *  Fetches user personal info along with other profile screen data
     */
    const getProfileDetails = flow(function* (screenId: string, details: Array<string>) {
      try {
        self.isLoadingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const params = { key: 'info_params', value: details }
        const data = yield Api.getProfileDetails(params)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        updateUserDetail(data.msg)
        self.isLoadingProfileDetails = false
        return data.msg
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
        self.kycRemainingSteps = data.msg
        return data.msg
      } catch (error) {
        self.isLoadingKYCDetails = false
        self.kycStatus = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getKycRemainingStepsFailed',
        })
      }
    })

    /**
     *  fetches user personal info along with other profile screen data
     */
    const getKycUrl = flow(function* (screenId: string) {
      try {
        self.isLoadingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.getKycUrl()
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        self.isLoadingProfileDetails = false
        self.kycUrl = data.msg
      } catch (error) {
        self.isLoadingProfileDetails = false
        switch (error.code) {
          case 422073 :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.getKycUrlMaximumLimitExceeded',
            })
            break
          default :
            self.snackbars.put({
              id: screenId,
              status: SnackbarStatusEnum.ERROR,
              error: 'accountApi.getKycUrlFailed',
            })
        }
      }
    })

    /**
     *  Update otp error state
     */
    const setOtpError = (status = false): void => {
      self.otpError = status
    }

    /** account-api-invokes call for withdraw money */
    const postKycVerifyEmailOtp = flow(function* (screenId: string, otp: number, callback: Function) {
      const payload = {
        'otp': otp,
      }
      setOtpError(false)
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const result = yield Api.postKycVerifyEmailOtp(payload)
        callback && callback()
        yield getProfileDetails(screenId, ['personal_info'])
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = result
        const { response } = msg
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: 'accountApi.successEmailVerified' })
      } catch (err) {
        if (err.code === 422006) {
          setOtpError(true)
        } else {
          callback && callback()
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.emailVerificationFailed'
          })
        }
      }
    })

    /**
     *  Update user personal info along with other profile screen data
     */
    const updateProfileDetails = flow(function* (screenId: string, payload: object, setAvatar?: Function) {
      try {
        self.isUpdatingProfileDetails = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })

        const data = yield Api.postProfileDetails(payload)
        const profileDetails = yield getProfileDetails(screenId, ['personal_info'])

        const avatarId = Number(self.personalInformation.avatarImg.split('-')[1])
        const settings = getParent<RootStore>(self, 1).PokerTables.pokerTableSettings.currentSettings.settingOptions

        yield self.env.lobbyConnector.setTableSettings(settings[SETTINGS_OPTIONS.muckHand].isSelected, settings[SETTINGS_OPTIONS.showHandStrength].isSelected, avatarId) // Need to send avatar as well as table setting request to set avatar at backend
        yield self.env.lobbyConnector.setUserAvatar(avatarId)

        self.isUpdatingProfileDetails = false
        if (screenId === 'MyProfileModal') {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.SUCCESS,
            error: 'accountApi.updateProfilePicSuccess',
          })
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.SUCCESS,
            error: 'accountApi.updateProfileDetailsSuccess',
          })
        }

        if (setAvatar) {
          setAvatar(profileDetails)
          getParent<RootStore>(self, 1).PokerTables.setUserAvatar(avatarId) // Updating avatar across all open tables
        }

      } catch (error) {
        self.isUpdatingProfileDetails = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateProfileDetailsFailed',
        })
      }
    })

    /**
     *  Update user account info
     */
    const postAcccountDetails = flow(function* (screenId: string, payload: object) {
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postAccountDetails(payload)
      } catch (error) {
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateAccountDetailsFailed',
        })
      }
    })

    /**
     *  Update user account info
     */
    const postDocDetails = flow(function* (screenId: string, payload: object) {
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postDocDetails(payload)
      } catch (error) {
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateDocDetailsFailed',
        })
      }
    })

    /**
     *  Update user account info
     */
    const postUploadDetails = flow(function* (screenId: string, payload: object) {
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postUploadDetails(payload)
        self.uploadUrls = data.msg
        return data.msg
      } catch (error) {
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateFileDetailsFailed',
        })
      }
    })

    /**
     *  Update user account info
     */
    const putUploadDocs = flow(function* (screenId: string, payload: object) {
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.putUploadDocs(payload)
      } catch (error) {
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateFileDetailsFailed',
        })
      }
    })

    /**
     *  Update kyc info
     */
    const processKycDetails = flow(function* (screenId: string, payload: any) {
      try {
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })

        const uploadUrls = yield postUploadDetails(screenId, payload.urlPayload)

        const frontImagePayload = {
          uri: payload.frontImagePayload.uri,
          uploadUrl: uploadUrls.frontUrl
        }

        yield putUploadDocs(screenId, frontImagePayload)

        const backImagePayload = {
          uri: payload.backImagePayload.uri,
          uploadUrl: uploadUrls.backUrl
        }
        yield putUploadDocs(screenId, backImagePayload)

        yield postDocDetails(screenId, payload.verifyPayload)

        yield getKycRemainingSteps(screenId)

      } catch (error) {
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateKycDetailsFailed',
        })
      }
    })

    /**
     * remove url before each fetch request
     * **/
    const resetUrl = () => {
      self.kycUrl = {
        url: '',
        expiredOn: '',
        message: ''
      }
    }

    const resetData = () => {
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
      getKycUrl,
      updateProfileDetails,
      postKycVerifyEmailOtp,
      postAcccountDetails,
      postDocDetails,
      postUploadDetails,
      putUploadDocs,
      processKycDetails,
      clearRequests,
      removeRequest,
      resetData,
      setOtpError,
      resetUrl
    }
  })

export default UserStore
