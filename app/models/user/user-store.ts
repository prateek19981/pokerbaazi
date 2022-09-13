import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { claimsFilterValues, defaultFilterValues, KycStep, userInitialData } from './user-data'
import { KYC_BUTTON, KYC_STEP_STATUS } from '../../screens/drawer-kyc/kyc-status'
import { GAME_ID, SNACKBAR_STATUS, TOURNEY_TYPE } from '@constants'
import { SETTINGS_OPTIONS } from '../poker-tables/poker-table-main'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { KycDocStatus, KycScreenComponentKey } from '../../screens/drawer-kyc-stepwise/kyc-constants'
import { DATE_FORMAT, formatDate, getQueryString } from '@utils'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

const retryStates = [KYC_STEP_STATUS.FAILED, KYC_STEP_STATUS.REJECTED]

const userActions = self => ({
  setShowPersonalisedTargetModal: (value: boolean) => {
    self.isPersonalisedTargetModalSeen = value
  },
  updateUserDetail: (data) => {
    const { personalInformation, addressProof, panCard, account, supportedDocuments, dailyLbWinnings, lifetimeLbWinnings, ftdBonus, userNameDetails, postSignupBonusCode, personalisedTargets } = data
    if (personalInformation) {
      self.personalInformation = personalInformation
      if (personalInformation.username) {
        self.rootStore.AuthStore.saveUsername(personalInformation.username)
      }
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
    if (dailyLbWinnings) {
      self.dailyLbWinnings = dailyLbWinnings
    }
    if (lifetimeLbWinnings) {
      self.lifetimeLbWinnings = lifetimeLbWinnings
    }
    if (ftdBonus) {
      self.ftdBonus = ftdBonus
    }
    if (userNameDetails) {
      self.userNameDetails = userNameDetails
    }
    if (postSignupBonusCode) {
      self.postSignupBonusCode = postSignupBonusCode
    }
    if (personalisedTargets) {
      self.personalisedTargets = personalisedTargets
      const activeTarget = personalisedTargets.activeTargets?.find((target) => !target.isSeen)
      if (activeTarget) {
        self.personalisedTargetModalData = activeTarget
        self.isPersonalisedTargetModalSeen = activeTarget.isSeen
      }
    }
  },

  updateSelectedStateName: (state) => {
    const updatedAddress = { ...self.addressProof.address, state }
    self.addressProof = { ...self.addressProof, address: updatedAddress }
  },

  updateKycScreenData: (screen, data) => {
    const updatedConfig = { [screen]: { ...self.kycInfo[screen], ...data } }
    self.kycInfo = { ...self.kycInfo, ...updatedConfig }
  },

  updateKycData: (docDetails) => {
    const { address, pan, bankDetails } = docDetails || {}
    self.updateKycScreenData(KycScreenComponentKey.ADDRESS, address || {})
    self.updateKycScreenData(KycScreenComponentKey.PAN, pan || {})
    self.updateKycScreenData(KycScreenComponentKey.BANK, bankDetails || {})
    const { kycConfig } = self.rootStore.AppStaticConfigStore

    Object.keys(kycConfig).map((key) => {
      const config = kycConfig[key]

      let isDependentDocVerified = true;
      (config?.dependencyDoc || []).map((doc) => {
        const { documentStatus } = self.kycInfo[doc]
        isDependentDocVerified = isDependentDocVerified && documentStatus === KycDocStatus.SUCCESS
        return true
      })
      self.updateKycScreenData(key, { isDisabled: !isDependentDocVerified })
      return true
    })
  },

  updateKycSteps: (docDetails, kycRemainingStep) => {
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
      steps[address].status = docDetails.address.documentStatus
      steps[pan].status = docDetails.pan.documentStatus
      steps[bank].status = docDetails.bankDetails.documentStatus
      button = KYC_BUTTON.ACCOUNT_PENDING
      if (retryStates.includes(docDetails.bankDetails.documentStatus)) {
        button = KYC_BUTTON.ACCOUNT_RETRY
      } else if (docDetails.bankDetails.documentStatus === KYC_STEP_STATUS.PENDING) {
      }
    } else if (kycRemainingStep === 0) {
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
      message: '',
    }
  },

  resetData: () => {
    self.isLoadingProfileDetails = true
  },

  clearUserData: () => {
    Object.keys(userInitialData).forEach(key => {
      self[key] = userInitialData[key]
    })
  },

  changeUserNameStatusDetails: () => {
    self.userNameDetails = {
      isChanged: true,
      sessionCount: null
    }
  },
  setIsUpdateUsernameModalVisible: (status: boolean) => {
    self.isUpdateUsernameModalVisible = status
  },
  setUsernameUpdateConfirmationVisible: (status: boolean) => {
    self.isUsernameUpdateConfirmationVisible = status
  },
  setIsUpdateUsernameLoading: (status: boolean) => {
    self.isUpdateUsernameLoading = status
  },
  setNewUsername: (username = '') => {
    self.newUsername = username
  },
  setUsernameErrorMessage: (error: string) => {
    self.usernameErrorMessage = error
  },
  getCashierRelatedData: flow(function* () {
    try {
      const result = yield Api.getCashierData(['personal_info'])
      const { personalInformation, password, kyc } = result?.msg || {}
      const { activeMethod = '', kycRemainingStep = 4 } = kyc
      if (personalInformation) {
        self.personalInformation = personalInformation
      }
      self.kycRemainingSteps = { ...self.kycRemainingSteps, kycRemainingStep, activeMethod }
      self.rootStore.ChangePasswordStore.updatePasswordStatus(password?.status || 0)
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'getCashierBalancesFailed',
        sentryLogText: 'getCashierData',
      })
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
      self.isLoadingProfileDetails = false
      self.rootStore.showApiError({
        error,
        defaultError: 'getProfileDetailsFailed',
        sentryLogText: 'getProfileDetails',
      })
    }
  }),

  getKycRemainingSteps: flow(function* () {
    try {
      self.isLoadingKYCDetails = true
      const data = yield Api.getKycStatus()
      self.isLoadingKYCDetails = false
      const {
        kycRemainingStep,
        activeMethod,
        addressDocuments,
        kycStepStatus,
        docDetails,
        invoidFail,
        message,
      } = data.msg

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
      self.rootStore.showApiError({
        error,
        defaultError: 'getKycRemainingStepsFailed',
        sentryLogText: 'getKycStatus',
      })
    }
    return null
  }),

  getStatesList: flow(function* () {
    try {
      const result = yield Api.getStatesList()
      const { states } = result?.msg || {}
      self.states = states
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getStatesListFailed', sentryLogText: 'getStatesList' })
    }
  }),
  /**
   *  fetches user personal info along with other profile screen data
   */
  getKycUrl: flow(function* () {
    try {
      self.isLoadingProfileDetails = true
      const data = yield Api.getKycUrl()
      self.isLoadingProfileDetails = false
      self.kycUrl = data.msg
    } catch (error) {
      self.isLoadingProfileDetails = false
      self.rootStore.showApiError({ error, defaultError: 'getKycUrlFailed', sentryLogText: 'getKycUrl' })
    }
  }),

  /** account-api-invokes call for withdraw money */
  postKycVerifyEmailOtp: flow(function* (screenId: string, otp: number, callback: FunctionType) {
    self.rootStore.OtpStore.setOtpError(false)
    try {
      yield Api.postKycVerifyEmailOtp({ otp })
      callback && callback()
      yield self.getKycRemainingSteps()
      self.rootStore.ToasterStore.showSnackbar({
        id: screenId,
        status: SNACKBAR_STATUS.SUCCESS,
        error: 'accountApi.updateEmailSuccess',
      })
    } catch (error) {
      if ([ERROR_CODES.OTP_INCORRECT, ERROR_CODES.OTP_EXPIRED, ERROR_CODES.OTP_LIMIT_EXCEED].includes(error.code)) {
        self.rootStore.OtpStore.setOtpError(true)
      } else {
        callback && callback()
      }
      if (error.code !== ERROR_CODES.OTP_INCORRECT) {
        self.rootStore.showApiError({
          error,
          defaultError: 'emailVerificationFailed',
          sentryLogText: 'postKycVerifyEmailOtp',
        })
      }
    }
  }),

  /**
   *  Update user personal info along with other profile screen data
   */
  updateProfileDetails: flow(function* (screenId: string, payload: ObjectType, setAvatar?: FunctionType, fetchData?: any) {
    try {
      self.isUpdatingProfileDetails = true
      yield Api.postProfileDetails(payload)
      const profileDetails = yield self.getProfileDetails(screenId, fetchData || ['personal_info', 'username_status'])
      const avatarId = self.personalInformation.avatarImg
      const settings = self.rootStore.PokerTables.pokerTableSettings.currentSettings.settingOptions

      const usernameUpdated = !!payload.username

      yield self.env.lobbyConnector.setTableSettings(
        settings[SETTINGS_OPTIONS.muckHand].isSelected,
        settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
        avatarId,
        usernameUpdated
      ) // Need to send avatar as well as table setting request to set avatar at backend
      yield self.env.lobbyConnector.setUserAvatar(avatarId)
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
        self.rootStore.AppStaticConfigStore.newGameServerEnabled && self.env.sfsMainLobbyConnector?.setTableSettings(
          settings[SETTINGS_OPTIONS.muckHand].isSelected,
          settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
          avatarId,
        ) // Need to send table setting request to set avatar at zoom server
      }
      return profileDetails
    } catch (error) {
      self.isUpdatingProfileDetails = false
      if (error?.code === ERROR_CODES.INVALID_USER_NAME) {
        return { error: error?.message }
      }
      self.rootStore.showApiError({
        error,
        defaultError: 'updateProfileDetailsFailed',
        sentryLogText: 'postProfileDetails',
      })
      return null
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
        error: 'accountApi.enterOtpToVerify',
      })
      return true
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'updateProfileDetailsFailed',
        sentryLogText: 'postProfileDetails',
      })
      return false
    }
  }),

  /**
   *  Update user account info
   */
  postAccountDetails: flow(function* (screenId: string, payload: ObjectType) {
    try {
      yield Api.postAccountDetails(payload)
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'updateAccountDetailsFailed',
        sentryLogText: 'postAccountDetails',
      })
    }
  }),

  /**
   *  Update user account info
   */
  postDocDetails: flow(function* (screenId: string, payload: ObjectType) {
    try {
      yield Api.postDocDetails(payload)
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'updateDocDetailsFailed', sentryLogText: 'postDocDetails' })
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
        uploadUrl: uploadUrls.msg.frontUrl,
      }

      yield Api.putUploadDocs(frontImagePayload)

      const backImagePayload = {
        uri: payload.backImagePayload.uri,
        uploadUrl: uploadUrls.msg.backUrl,
      }
      yield Api.putUploadDocs(backImagePayload)

      yield Api.postDocDetails(payload.verifyPayload)

      yield self.getKycRemainingSteps()
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'putUploadDocs|putUploadDocs|postDocDetails',
      })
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
        uploadUrl: uploadUrls.msg.frontUrl,
      }

      yield Api.putUploadDocs(frontImagePayload)

      if (uploadUrls.msg.backUrl) {
        const backImagePayload = {
          uri: payload.uri.backImage,
          uploadUrl: uploadUrls.msg.backUrl,
        }
        yield Api.putUploadDocs(backImagePayload)
      }

      return true
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'postUploadDetails|putUploadDocs|putUploadDocs',
      })
      return false
    }
  }),

  initKyc: flow(function* (screenId: string, payload: any) {
    try {
      const result = yield Api.initiateKyc(payload)
      const data = result?.msg?.response?.data || []
      return data[0] || {}
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getInitiateKycFailed', sentryLogText: 'initiateKyc' })
      return false
    }
  }),

  isUsernameAvailable: flow(function* (username: string) {
    try {
      const result = yield Api.getIsUsernameAvailable({ username })
      const data = result?.msg?.response?.data || {}
      return { data, error: '' }
    } catch (error) {
      return { data: '', error: error?.message }
    }
  }),

  redeemPostSignupBonusCode: flow(function* (payload: any) {
    try {
      const resp = yield Api.postSignupBonusCode(payload)
      const data = resp?.msg?.response?.data || ''
      if (resp?.error) {
        const apiError = resp?.error
        return { error: apiError?.message }
      }
      if (data?.message) {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: data?.message,
        }, {
          translate: false
        })
      }
      return { data, error: '' }
    } catch (apiError) {
      return { error: apiError?.message }
    }
  }),

  getProfileQueryString: () => {
    const { personalInformation } = self
    const { firstName = '', lastName = '', email = '', mobile = '' } = personalInformation
    return getQueryString([
      { key: 'email', value: email },
      { key: 'fullname', value: `${firstName} ${lastName}`.trim() },
      { key: 'mobile', value: mobile }
    ])
  }
})

const coinEnquiryActions = self => ({

  fetchCoinsEnquiryFiltersList: flow(function* () {
    try {
      const result = yield Api.getCoinsEnquiryFiltersList()
      const data = result?.msg || { stakes: [] }
      self.coinEnquiryBBList = data?.stakes || []
      return data
    }
    catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'getCoinSummaryBBListFailed', sentryLogText: 'fetchCoinsEnquiryFiltersList' })
      return false
    }
  }),

  fetchUserCoins: flow(function* () {

    let areFiltersUnchanged = true
    Object.keys(self.coinEnquiryFiltersEdited).forEach(filterKey => {
      areFiltersUnchanged = areFiltersUnchanged && self.coinEnquiryFiltersEdited[filterKey] === self.coinEnquiryFilters[filterKey]
    })

    if (!areFiltersUnchanged || !self.coinsFetched) {
      try {
        const { startDate, endDate, blindsFrom, blindsTo, gameTypeTexas, gameTypePlo4, gameTypePlo5, gameTypePlo6, gameFormatCashGame, gameFormatZoom } = self.coinEnquiryFiltersEdited
        self.coinEnquiryFilters = { ...self.coinEnquiryFiltersEdited }
        self.coinsFetched = false
        self.isLoadingCoinsEnquiry = true
        const params: any = {
          from_date: formatDate(startDate, DATE_FORMAT.YYYY_MM_DD),
          to_date: formatDate(endDate, DATE_FORMAT.YYYY_MM_DD),
        }

        if (blindsFrom) params.stake_from = String(blindsFrom)
        if (blindsTo) params.stake_to = String(blindsTo)

        let gameTypes = ''
        if (gameTypeTexas) gameTypes += `${GAME_ID.HOLD_EM},`
        if (gameTypePlo4) gameTypes += `${GAME_ID.PLO_4},`
        if (gameTypePlo5) gameTypes += `${GAME_ID.PLO_5},`
        if (gameTypePlo6) gameTypes += `${GAME_ID.PLO_6},`

        if (gameTypes) params.game_types = gameTypes.slice(0, -1)

        let tournamentTypes = ''
        if (gameFormatCashGame) tournamentTypes += `${TOURNEY_TYPE.CASH},`
        if (gameFormatZoom) tournamentTypes += `${TOURNEY_TYPE.ZOOM},`

        if (tournamentTypes) params.tournament_types = tournamentTypes.slice(0, -1)

        const data = yield Api.getUserCoinsEnquiry(params)

        self.totalCoins = data.msg.totalCoins
        self.isLoadingCoinsEnquiry = false
        self.coinsFetched = true
        return data.msg
      } catch (error) {
        self.isLoadingCoinsEnquiry = false
        self.rootStore.showApiError({
          error,
          defaultError: 'userCoinEnquiryFailed',
          sentryLogText: 'fetchUserCoins',
        })
      }
    }
  }),

  updateFilters: (filters) => {
    self.coinEnquiryFiltersEdited = { ...self.coinEnquiryFiltersEdited, ...filters }
  },

  resetFilters: () => {
    self.coinEnquiryFiltersEdited = { ...self.coinEnquiryFilters }
  },

  clearFilters: () => {
    self.coinEnquiryFiltersEdited = { ...defaultFilterValues }
  }

})

const personalisedTargetsActions = self => ({

  fetchRecentClaims: flow (function* () {
    let areFiltersUnchanged = true
    Object.keys(self.recentClaimsFiltersEdited).forEach(filterKey => {
      areFiltersUnchanged = areFiltersUnchanged && self.recentClaimsFiltersEdited[filterKey] === self.recentClaimsFilters[filterKey]
    })

    try {
      const { startDate, endDate, type } = self.recentClaimsFiltersEdited
      self.recentClaimsFilters = { ...self.recentClaimsFiltersEdited }
      self.isLoadingRecentClaims = true
      const params: any = {
        offset: 0,
        limit: 10,
        from_date: formatDate(startDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
        to_date: formatDate(endDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss),
      }

      if (type) params.prize_type = String(type)

      const data = yield Api.getRecentClaims(params)
      self.recentClaims = data.msg.claimsList
      self.isLoadingRecentClaims = false
      return data.msg
    } catch (error) {
      self.isLoadingRecentClaims = false
      self.rootStore.showApiError({
        error,
        defaultError: 'userRecentClaimsFailed',
        sentryLogText: 'fetchRecentClaims',
      })
    }
  }),

  clearClaimsFilters: () => {
    self.recentClaimsFiltersEdited = { ...claimsFilterValues }
  },

  updateClaimsFilters: (filters) => {
    self.recentClaimsFiltersEdited = { ...self.recentClaimsFiltersEdited, ...filters }
  },

  setTargetSeen: flow(function* (targetId) {
    const params: any = {
      target_id: targetId
    }
    try {
      const result = yield Api.putTargetSeen(params)
      const data = result?.msg
      return data
    }
    catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'setTargetSeenFailed', sentryLogText: 'setTargetSeen' })
      return false
    }
  })
})

export const UserModel = types
  .model('UserDetailsStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .actions(userActions)
  .actions(personalisedTargetsActions)
  .actions(coinEnquiryActions)

  .volatile(() => ({ ...userInitialData }))
  .views((self) => ({
    get isUsernameChangeAllowed () {
      return !self.userNameDetails?.isChanged && self.userNameDetails?.sessionCount && self.userNameDetails?.sessionCount < 3
    },
    get filtersCount() {
      const counts: any = {
        blinds: 0,
        gameType: 0,
        gameFormat: 0,
        date: 1,
        total: 1
      }

      self.coinEnquiryFiltersEdited.blindsFrom && counts.blinds++
      self.coinEnquiryFiltersEdited.blindsTo && counts.blinds++
      counts.total += counts.blinds

      self.coinEnquiryFiltersEdited.gameTypeTexas && counts.gameType++
      self.coinEnquiryFiltersEdited.gameTypePlo4 && counts.gameType++
      self.coinEnquiryFiltersEdited.gameTypePlo5 && counts.gameType++
      self.coinEnquiryFiltersEdited.gameTypePlo6 && counts.gameType++
      counts.total += counts.gameType

      self.coinEnquiryFiltersEdited.gameFormatCashGame && counts.gameFormat++
      self.coinEnquiryFiltersEdited.gameFormatZoom && counts.gameFormat++
      counts.total += counts.gameFormat

      return counts
    }
  }))
