import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { KycStep, userInitialData } from './user-data'
import { KYC_BUTTON, KYC_STEP_STATUS } from '../../screens/drawer-kyc/kyc-status'
import { SNACKBAR_STATUS } from '@constants'
import { SETTINGS_OPTIONS } from '../poker-tables/poker-table-main'
import { Sentry } from '@services'
import Messages from '../../i18n/en.json'
import { withRootStore } from '../../models/extensions/with-root-store'
import { withEnvironment } from '../../models/extensions/with-environment'
import { Device, updateUserProfileHansel, USER_PROFILE } from '@utils'
import { KycScreenComponentKey } from '../../screens/drawer-kyc-stepwise/kyc-constants'

const retryStates = [KYC_STEP_STATUS.FAILED, KYC_STEP_STATUS.REJECTED]

export const UserModel = types
  .model('UserDetailsStore', {
  })
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => userInitialData)
  .actions(self => ({
    /**
     *
     * Updates the model based on the data received in account-api-invokes response
     */
    updateUserDetail: (data) => {
      const { personalInformation, addressProof, panCard, account, supportedDocuments } = data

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
    },

    updateKycScreenData: function (screen, data) {
      const updatedConfig = { [screen]: { ...self.kycInfo[screen], ...data } }
      self.kycInfo = { ...self.kycInfo, ...updatedConfig }
    },

    updateKycData: function (docDetails) {
      const { address, pan, bankDetails } = docDetails || {}
      this.updateKycScreenData(KycScreenComponentKey.ADDRESS, address || {})
      this.updateKycScreenData(KycScreenComponentKey.PAN, pan || {})
      this.updateKycScreenData(KycScreenComponentKey.BANK, bankDetails || {})
    },

    updateKycSteps: function (docDetails, kycRemainingStep) {
      const steps = [...self.kycSteps]
      const { address, pan, bank } = KycStep
      let button = KYC_BUTTON.START
      if (kycRemainingStep === 4) {
        button = KYC_BUTTON.EMAIL_PENDING
      } else if (kycRemainingStep === 3) {
        steps[address].status = docDetails.address.documentStatus
        if (retryStates.includes(docDetails.address.documentStatus)) {
          button = KYC_BUTTON.ADDRESS_RETRY
        } else if (docDetails.address.documentStatus === KYC_STEP_STATUS.PENDING) {
          button = KYC_BUTTON.START
        }
      } else if (kycRemainingStep === 2) {
        steps[address].status = docDetails.address.documentStatus
        steps[pan].status = docDetails.pan.documentStatus
        button = KYC_BUTTON.PAN_PENDING
        if (retryStates.includes(docDetails.pan.documentStatus)) {
          button = KYC_BUTTON.PAN_RETRY
        } else if (docDetails.pan.documentStatus === KYC_STEP_STATUS.FAILED) {
        }
      } else if (kycRemainingStep === 1) {
        this.updateKycScreenData(KycScreenComponentKey.BANK, { isDisabled: false })
        steps[address].status = docDetails.address.documentStatus
        steps[pan].status = docDetails.pan.documentStatus
        steps[bank].status = docDetails.bankDetails.documentStatus
        button = KYC_BUTTON.ACCOUNT_PENDING
        if (retryStates.includes(docDetails.bankDetails.documentStatus)) {
          button = KYC_BUTTON.ACCOUNT_RETRY
        } else if (docDetails.bankDetails.documentStatus === KYC_STEP_STATUS.PENDING) {
        }
      } else if (kycRemainingStep === 0) {
        this.updateKycScreenData(KycScreenComponentKey.BANK, { isDisabled: false })
        button = KYC_BUTTON.COMPLETE
      }
      self.kycButton = button
    },

    /**
     * remove url before each fetch request
     * **/
    resetUrl: () => {
      self.kycUrl = {
        url: '',
        expiredOn: '',
        message: ''
      }
    },

    resetData: () => {
      self.isLoadingProfileDetails = true
    }

  }))
  .actions(self => ({
    getCashierRelatedData: flow(function* (screenId: string, infoPrams = ['personal_info']) {
      try {
        const result = yield Api.getCashierData(infoPrams)
        const { personal_info: personalInfo, password, kyc } = result?.msg || {}
        const { activeMethod = "", kycRemainingStep = 4 } = kyc
        if (personalInfo) {
          self.personalInformation = personalInfo
        }
        self.kycRemainingSteps = { ...self.kycRemainingSteps, kycRemainingStep, activeMethod }
        self.rootStore.ChangePasswordStore.updatePasswordStatus(password?.status || 0)
      } catch (error) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getCashierBalancesFailed' })
        Sentry.log(`Get cashier data failed: ${error}`)
      }
    }),

    /**
     *  Fetches user personal info along with other profile screen data
     */
    getProfileDetails: flow(function* (screenId: string, details: Array<string>) {
      try {
        self.isLoadingProfileDetails = true
        const params = { key: 'info_params', value: details }
        const data = yield Api.getProfileDetails(params)
        self.updateUserDetail(data.msg)
        self.isLoadingProfileDetails = false
        return data.msg
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getProfileDetailsFailed',
        }
        self.isLoadingProfileDetails = false
        Sentry.log(`Get user profile details: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    getKycRemainingSteps: flow(function* (screenId: string) {
      try {
        self.isLoadingKYCDetails = true
        const data = yield Api.getKycStatus()
        self.isLoadingKYCDetails = false
        const { kycRemainingStep, activeMethod, addressDocuments, kycStepStatus, docDetails, invoidFail, message } = data.msg

        const hanselProfilePayload: any = {}
        hanselProfilePayload[USER_PROFILE.KYC_STATUS] = kycRemainingStep === 0 ? 'DONE' : 'NOT DONE'
        updateUserProfileHansel(hanselProfilePayload)

        self.kycRemainingSteps = {
          ...self.kycRemainingSteps,
          kycRemainingStep,
          activeMethod,
          addressDocuments,
          kycStepStatus,
          docDetails,
          invoidFail,
          message,
        }
        self.updateKycData(docDetails)
        self.updateKycSteps(docDetails, kycRemainingStep)
        return self.kycRemainingSteps

      } catch (error) {
        self.isLoadingKYCDetails = false
        self.kycStatus = false
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getKycRemainingStepsFailed',
        }
        Sentry.log(`Get kyc remaining steps error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
      return null
    })
  }))
  .actions(self => ({
    /**
     *  fetches user personal info along with other profile screen data
     */
    getKycUrl: flow(function* (screenId: string) {
      try {
        self.isLoadingProfileDetails = true
        const data = yield Api.getKycUrl()
        self.isLoadingProfileDetails = false
        self.kycUrl = data.msg
      } catch (error) {
        self.isLoadingProfileDetails = false
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422101]
        const errorCodesOneToMultiple = [422068, 422069, 422070, 422071, 422072, 422075]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Get Kyc url api error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Get kyc error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getKycUrlFailed',
          }
          Sentry.log(`Kyc url failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    /** account-api-invokes call for withdraw money */
    postKycVerifyEmailOtp: flow(function* (screenId: string, otp: number, callback: Function) {
      const payload = {
        'otp': otp,
      }
      self.rootStore.OtpStore.setOtpError(false)
      try {
        yield Api.postKycVerifyEmailOtp(payload)
        callback && callback()
        yield self.getKycRemainingSteps(screenId)
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.SUCCESS, error: 'accountApi.successEmailVerified' })
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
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
    }),

    /**
     *  Update user personal info along with other profile screen data
     */
    updateProfileDetails: flow(function* (screenId: string, payload: object, setAvatar?: Function) {
      try {
        self.isUpdatingProfileDetails = true

        yield Api.postProfileDetails(payload)
        const profileDetails = yield self.getProfileDetails(screenId, ['personal_info'])

        const avatarId = self.personalInformation.avatarImg
        const settings = self.rootStore.PokerTables.pokerTableSettings.currentSettings.settingOptions

        if (!Device.isSchool) {
          yield self.env.lobbyConnector.setTableSettings(settings[SETTINGS_OPTIONS.muckHand].isSelected, settings[SETTINGS_OPTIONS.showHandStrength].isSelected, avatarId) // Need to send avatar as well as table setting request to set avatar at backend
          yield self.env.lobbyConnector.setUserAvatar(avatarId)
        }
        self.isUpdatingProfileDetails = false
        if (screenId === 'MyProfileModal') {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.SUCCESS,
            error: 'accountApi.updateProfilePicSuccess',
          })
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.SUCCESS,
            error: 'accountApi.updateProfileDetailsSuccess',
          })
        }

        if (setAvatar) {
          setAvatar(profileDetails)
          self.rootStore.PokerTables.setUserAvatar(avatarId) // Updating avatar across all open tables
        }

      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.updateProfileDetailsFailed',
        }
        self.isUpdatingProfileDetails = false
        Sentry.log(`Updated user profile details: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    /**
     *  Update user email address
     */
    updateEmail: flow(function* (screenId: string, email: string) {
      try {
        yield Api.postProfileDetails({ email })
        yield self.getProfileDetails(screenId, ['personal_info'])
        self.rootStore.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.emailUpdated',
        })
        return true
      } catch (error) {
        if (error?.code === 422002 && error?.message) {
          const message = error.message
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.dynamicError',
            dynamicValues: { 'ERROR': message }
          })
          Sentry.log(`Update user email error: ${{ error: { message } }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.updateProfileDetailsFailed',
          }
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
        return false
      }
    }),

    /**
     *  Update user account info
     */
    postAccountDetails: flow(function* (screenId: string, payload: object) {
      try {
        yield Api.postAccountDetails(payload)
      } catch (error) {
        const errorCodesOneToOne = [422100, 422073, 422119, 422120]
        const errorCodesOneToMultiple = [422070, 422121]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Post account details with error codes: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Post account details with error messages: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.updateAccountDetailsFailed',
          }
          Sentry.log(`Update account details failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    /**
     *  Update user account info
     */
    postDocDetails: flow(function* (screenId: string, payload: object) {
      try {
        yield Api.postDocDetails(payload)
      } catch (error) {
        const errorCodesOneToOne = [422100, 422073, 422074, 422076, 422118]
        const errorCodesOneToMultiple = [422070]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Post doc details error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Post doc details error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.updateDocDetailsFailed',
          }
          Sentry.log(`Update doc details failed: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    /**
     *  Update kyc info
     */
    processKycDetails: flow(function* (screenId: string, payload: any) {
      try {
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

        yield self.getKycRemainingSteps(screenId)
      } catch (error) {
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422117]
        const errorCodesOneToMultiple = [422068, 422069, 422070, 422071, 422072, 422075, 422122]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Process Kyc details error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Process Kyc details error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.updateKycDetailsFailed',
          }
          Sentry.log(`Update Kyc details failed error: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    /**
     *  Update kyc info
     */
    uploadDocImage: flow(function* (screenId: string, payload: any) {
      try {
        const uploadUrls = yield Api.postUploadDetails(payload.names)

        const frontImagePayload = {
          uri: payload.uri.frontImage,
          uploadUrl: uploadUrls.msg.frontUrl
        }

        yield Api.putUploadDocs(frontImagePayload)

        if (uploadUrls.msg.backUrl) {
          const backImagePayload = {
            uri: payload.uri.backImage,
            uploadUrl: uploadUrls.msg.backUrl
          }
          yield Api.putUploadDocs(backImagePayload)
        }

        return true
      } catch (error) {
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422117]
        const errorCodesOneToMultiple = [422068, 422069, 422070, 422071, 422072, 422075, 422122]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Upload KYC document image error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Upload KYC document image error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.updateKycDetailsFailed',
          }
          Sentry.log(`Upload KYC document image failed error: ${{ error: snackbarData }}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
        return false
      }
    }),

    postUserCoinSummary: flow(function* (screenId: string, startDate: string, endDate: string) {
      try {
        self.isLoadingCoinsEnquiry = true
        const params = [
          { key: 'from_date', value: startDate },
          { key: 'to_date', value: endDate },
        ]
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
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.userDateSelectionError',
          })
        } else {
          Sentry.log(`Post user coin summary error: ${{ error: e, id: screenId }}`)
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.userCoinEnquiry',
          })
        }
      }
    }),

    initKyc: flow(function* (screenId: string, payload: any) {
      try {
        const result = yield Api.initiateKyc(payload)
        const data = result?.msg?.response?.data || []
        return data[0] || {}
      } catch (error) {
        const errorCodesOneToOne = [422073, 422074, 422076, 422087, 422100, 422101]
        const errorCodesOneToMultiple = [422068, 422069, 422071, 422072, 422075, 422070]
        if (error?.code && errorCodesOneToOne.includes(error.code) && Messages.apiErrorCodes[error.code]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorCodes.${error.code}.message`
          })
          Sentry.log(`Get Kyc url api error code: ${{ error: Messages.apiErrorCodes[error.code].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: `apiErrorMessages.${error.message.split('.')[0]}.message`
          })
          Sentry.log(`Get kyc error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else if (error?.code && errorCodesOneToMultiple.includes(error.code) && !Messages.apiErrorMessages[error.message.split('.')[0]]) {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: error.message.split('.')[0]
          }, { translate: false })
          Sentry.log(`Get kyc error message: ${{ error: Messages.apiErrorMessages[error.message.split('.')[0]].message }}`)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.unableToInitiateKyc'
          })
        }
        return false
      }
    })
  }))

export type UserStoreType = typeof UserModel.Type;
