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
import { KycStep } from './user-data'
import { KYC_BUTTON, KYC_STEP_STATUS } from '../../screens/drawer-kyc/kyc-status'
import { SnackbarStatusEnum } from '../constants'
import { RootStore } from '../root-store/root-store'
import { SETTINGS_OPTIONS } from '../poker-tables/poker-table-main'
import { Sentry } from '@services'
import Messages from '../../i18n/en.json'
import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../../models/extensions/with-environment'

const SupportedDocumentsArray = types.array(SupportedDocuments)

const UserStore = types
  .model('UserDetailsStore', {
  })
  .extend(withEnvironment)
  .extend(withRootStore)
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
      avatarImg: 1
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
      docDetails: {
        address: {
          documentNumber: '',
          documentSubType: '',
          documentStatus: '',
          documentComment: ''
        },
        pan: {
          documentNumber: '',
          documentStatus: '',
          documentComment: ''
        },
        bankDetails: {
          accountNumber: '',
          ifscCode: '',
          documentStatus: '',
          documentComment: ''
        }
      },
      message: '',
      invoidFail: false,
      activeMethod: '',
      addressDocuments: []
    },
    totalCoins: '',
    supportedDocuments: [],
    isLoadingProfileDetails: true,
    isLoadingKYCDetails: false,
    isUpdatingProfileDetails: false,
    isLoadingCoinsEnquiry: false,
    kycSteps: [
      { title: 'Address', status: 'pending' },
      { title: 'PAN Card', status: 'pending-next' },
      { title: 'Bank Account', status: 'pending-next' },
    ],
    kycButton: KYC_BUTTON.START,
  }))
  .actions((self) => {
    const retryStates = [KYC_STEP_STATUS.FAILED, KYC_STEP_STATUS.REJECTED]
    const updateKycSteps = (docDetails, kycRemainingStep, message) => {
      const steps = [...self.kycSteps]
      const { address, pan, bank } = KycStep
      let button = KYC_BUTTON.START
      let showMessage = false
      if (kycRemainingStep === 4) {
        button = KYC_BUTTON.EMAIL_PENDING
      } else if (kycRemainingStep === 3) {
        steps[address].status = docDetails.address.documentStatus
        if (retryStates.includes(docDetails.address.documentStatus)) {
          button = KYC_BUTTON.ADDRESS_RETRY
          showMessage = true
        } else if (docDetails.address.documentStatus === KYC_STEP_STATUS.PENDING) {
          button = KYC_BUTTON.START
          showMessage = true
        }
      } else if (kycRemainingStep === 2) {
        steps[address].status = docDetails.address.documentStatus
        steps[pan].status = docDetails.pan.documentStatus
        button = KYC_BUTTON.PAN_PENDING
        if (retryStates.includes(docDetails.pan.documentStatus)) {
          button = KYC_BUTTON.PAN_RETRY
          showMessage = true
        } else if (docDetails.pan.documentStatus === KYC_STEP_STATUS.FAILED) {
          showMessage = true
        }
      } else if (kycRemainingStep === 1) {
        steps[address].status = docDetails.address.documentStatus
        steps[pan].status = docDetails.pan.documentStatus
        steps[bank].status = docDetails.bankDetails.documentStatus
        button = KYC_BUTTON.ACCOUNT_PENDING
        if (retryStates.includes(docDetails.bankDetails.documentStatus)) {
          button = KYC_BUTTON.ACCOUNT_RETRY
          showMessage = true
        } else if (docDetails.bankDetails.documentStatus === KYC_STEP_STATUS.PENDING) {
          showMessage = true
        }
      } else if (kycRemainingStep === 0) {
        steps[address].status = docDetails.address.documentStatus
        steps[pan].status = docDetails.pan.documentStatus
        steps[bank].status = docDetails.bankDetails.documentStatus
        button = KYC_BUTTON.COMPLETE
      }
      self.kycSteps = steps
      self.kycButton = button
      self.kycRemainingSteps.message = showMessage ? message : ''
    }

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
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const params = { key: 'info_params', value: details }
        const data = yield Api.getProfileDetails(params)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        updateUserDetail(data.msg)
        self.isLoadingProfileDetails = false
        return data.msg
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getProfileDetailsFailed',
        }
        self.isLoadingProfileDetails = false
        Sentry.log(`Get user profile details: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const getKycRemainingSteps = flow(function* (screenId: string) {
      try {
        self.isLoadingKYCDetails = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.getKycStatus()
        self.isLoadingKYCDetails = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        const {
          kycRemainingStep,
          activeMethod,
          addressDocuments,
          kycStepStatus,
          docDetails,
          invoidFail,
          message,
        } = data.msg
        self.kycRemainingSteps.kycRemainingStep = kycRemainingStep
        self.kycRemainingSteps.activeMethod = activeMethod
        self.kycRemainingSteps.addressDocuments = addressDocuments
        self.kycRemainingSteps.kycStepStatus = kycStepStatus
        self.kycRemainingSteps.docDetails = docDetails
        self.kycRemainingSteps.invoidFail = invoidFail
        updateKycSteps(docDetails, kycRemainingStep, message)

        return kycRemainingStep

      } catch (error) {
        self.isLoadingKYCDetails = false
        self.kycStatus = false
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getKycRemainingStepsFailed',
        }
        Sentry.log(`Get kyc remaining steps error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    /**
     *  fetches user personal info along with other profile screen data
     */
    const getKycUrl = flow(function* (screenId: string) {
      try {
        self.isLoadingProfileDetails = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.getKycUrl()
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: '' })
        self.isLoadingProfileDetails = false
        self.kycUrl = data.msg
      } catch (error) {
        self.isLoadingProfileDetails = false
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422101]
        const errorCodesOneToMultiple = [422068, 422069, 422070, 422071, 422072, 422075]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Get Kyc url api error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Get kyc error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.getKycUrlFailed',
          }
          Sentry.log(`Kyc url failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    /** account-api-invokes call for withdraw money */
    const postKycVerifyEmailOtp = flow(function* (screenId: string, otp: number, callback: Function) {
      const payload = {
        'otp': otp,
      }
      self.rootStore.OtpStore.setOtpError(false)
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const result = yield Api.postKycVerifyEmailOtp(payload)
        callback && callback()
        yield getKycRemainingSteps(screenId)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = result
        const { response } = msg
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.SUCCESS, error: 'accountApi.successEmailVerified' })
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.emailVerificationFailed',
        }
        if (err.code === 422006) {
          self.rootStore.OtpStore.setOtpError(true)
        } else if (err.code === 422124) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpExpired'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else if (err.code === 422123) {
          self.rootStore.OtpStore.setOtpError(true)
          snackbarData.error = 'accountApi.otpVerificationExceeded'
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        } else {
          Sentry.log(`Post kyc verify email Otp: ${{ err, id: screenId }}`)
          callback && callback()
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    /**
     *  Update user personal info along with other profile screen data
     */
    const updateProfileDetails = flow(function* (screenId: string, payload: object, setAvatar?: Function) {
      try {
        self.isUpdatingProfileDetails = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })

        const data = yield Api.postProfileDetails(payload)
        const profileDetails = yield getProfileDetails(screenId, ['personal_info'])

        const avatarId = self.personalInformation.avatarImg
        const settings = getParent<RootStore>(self, 1).PokerTables.pokerTableSettings.currentSettings.settingOptions

        yield self.env.lobbyConnector.setTableSettings(settings[SETTINGS_OPTIONS.muckHand].isSelected, settings[SETTINGS_OPTIONS.showHandStrength].isSelected, avatarId) // Need to send avatar as well as table setting request to set avatar at backend
        yield self.env.lobbyConnector.setUserAvatar(avatarId)

        self.isUpdatingProfileDetails = false
        if (screenId === 'MyProfileModal') {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.SUCCESS,
            error: 'accountApi.updateProfilePicSuccess',
          })
        } else {
          self.rootStore.ToasterStore.showSnackbar({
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
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.updateProfileDetailsFailed',
        }
        self.isUpdatingProfileDetails = false
        Sentry.log(`Updated user profile details: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    /**
     *  Update user email address
     */
    const updateEmail = flow(function* (screenId: string, email: string) {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        yield Api.postProfileDetails({ email })
        yield getProfileDetails(screenId, ['personal_info'])
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SnackbarStatusEnum.SUCCESS,
          error: 'accountApi.emailUpdated',
        })
        return true
      } catch (error) {
        if (error?.code === 422002 && error?.message) {
          const message = error.message
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.dynamicError'
          }).setDynamicValues({ 'ERROR': message })
          Sentry.log(`Update user email error: ${{ error: { message } }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.updateProfileDetailsFailed',
          }
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
        return false
      }
    })

    /**
     *  Update user account info
     */
    const postAcccountDetails = flow(function* (screenId: string, payload: object) {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postAccountDetails(payload)
      } catch (error) {
        const errorCodesOneToOne = [422100, 422073, 422119, 422120]
        const errorCodesOneToMultiple = [422070, 422121]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Post acccount details with error codes: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Post acccount details with error messages: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.updateAccountDetailsFailed',
          }
          Sentry.log(`Update account details failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    /**
     *  Update user account info
     */
    const postDocDetails = flow(function* (screenId: string, payload: object) {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postDocDetails(payload)
      } catch (error) {
        const errorCodesOneToOne = [422100, 422073, 422074, 422076, 422118]
        const errorCodesOneToMultiple = [422070]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Post doc details error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Post doc details error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.updateDocDetailsFailed',
          }
          Sentry.log(`Update doc details failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    /**
     *  Update kyc info
     */
    const processKycDetails = flow(function* (screenId: string, payload: any) {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })

        const uploadUrls = yield Api.postUploadDetails(payload.urlPayload)

        const frontImagePayload = {
          uri: payload.frontImagePayload.uri,
          uploadUrl: uploadUrls.msg.frontUrl
        }

        yield Api.putUploadDocs(frontImagePayload)

        const backImagePayload = {
          uri: payload.backImagePayload.uri,
          uploadUrl: uploadUrls.msg.backUrl
        }
        yield Api.putUploadDocs(backImagePayload)

        yield Api.postDocDetails(payload.verifyPayload)

        yield getKycRemainingSteps(screenId)
      } catch (error) {
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422117]
        const errorCodesOneToMultiple = [422068, 422069, 422070, 422071, 422072, 422075, 422122]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Process Kyc details error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Process Kyc details error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.updateKycDetailsFailed',
          }
          Sentry.log(`Update Kyc details failed error: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    })

    const postUserCoinSummary = flow(function* (screenId: string, startDate: string, endDate: string) {
      try {
        self.isLoadingCoinsEnquiry = true
        const params = [
          { key: 'from_date', value: startDate },
          { key: 'to_date', value: endDate },
        ]
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.REQUESTED, error: '' })
        const data = yield Api.postUserCoinsEnquiry(params)
        self.totalCoins = data.msg.totalCoins
        self.isLoadingCoinsEnquiry = false
        return data.msg
      } catch (e) {
        self.isLoadingCoinsEnquiry = false
        if (e.code === 422081) {
          self.totalCoins = ''
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userDateSelectionError',
          })
        } else {
          Sentry.log(`Post user coin summary error: ${{ error: e, id: screenId }}`)
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userCoinEnquiry',
          })
        }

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

    return {
      getProfileDetails,
      getKycRemainingSteps,
      getKycUrl,
      updateProfileDetails,
      postKycVerifyEmailOtp,
      postAcccountDetails,
      postDocDetails,
      postUserCoinSummary,
      processKycDetails,
      resetData,
      resetUrl,
      updateEmail,
    }
  })

export default UserStore
