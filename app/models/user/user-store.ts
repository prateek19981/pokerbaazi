import { flow, types } from 'mobx-state-tree'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'

import { Api, ERROR_CODES, ErrorHandler, Firestore, launchHyperKyc, GoogleSignin, Logger } from '@services'
import { defaultFilterValues, KycStep, userInitialData } from './user-data'

import {
  AADHAAR_FETCHING_STEPS,
  AccountPendingErrorCodes,
  ACTIVE_AVATAR,
  DEFAULT_FETCHING_STEPS,
  FETCHING_FOR_BACK,
  GAME_ID,
  KYC_WORKFLOWS,
  KycDocStatus,
  KycScreenComponentKey,
  MANUAL_FETCHING_STEPS,
  PAN_FETCHING_STEPS,
  SELFIE_FETCHING_STEPS,
  SNACKBAR_STATUS,
  SnackbarStatus,
  STAKE_TYPES,
  ToasterPriority,
  TOURNEY_TYPE,
} from '@constants'
import {
  DATE_FORMAT,
  fixedToDecimal,
  formatDate,
  getQueryString,
  formatHMSToSec,
  getFormattedCurrentDateTime,
  trackEventCleverTap,
  TRACK_EVENTS,
  Device,
} from '@utils'

import { KYC_BUTTON, KYC_STEP_STATUS } from '../../screens/drawer-kyc/kyc-status'
import { BUY_IN_OPTIONS, SETTINGS_OPTIONS } from '../poker-tables/poker-table-main'
import { withEnvironment, withRootStore } from '../extensions'
import { userProps } from './user-props'

const retryStates = [KYC_STEP_STATUS.FAILED, KYC_STEP_STATUS.REJECTED]
const fbProfileActions = (self) => ({
  updateFbAccessToken: (accesstoken: string) => {
    self.fbAccessToken = accesstoken
  },
})
const userActions = (self) => ({
  setUpdateProfileDetailsLoading: (state: boolean) => {
    self.isUpdatingProfileDetails = state
  },
  updateUserDetail: (data) => {
    const {
      personalInformation,
      addressProof,
      panCard,
      account,
      supportedDocuments,
      dailyLbWinnings,
      lifetimeLbWinnings,
      ftdBonus,
      userNameDetails,
      postSignupBonusCode,
      personalisedTargets,
      currentLBWinnings,
      showTournamentLeaderboard = false,
      kycStatus,
    } = data
    self.isKycDone = kycStatus
    if (personalInformation) {
      self.personalInformation = { ...(self.personalInformation || {}), ...personalInformation }
      self.rootStore.AuthStore.setAvatarIcon(personalInformation.avatarImg)
      self.rootStore.AuthStore.setActiveAvatar(personalInformation.activeAvatar)
      self.rootStore.AuthStore.setAvatarExternalImage(personalInformation.avatarExternalImage)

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
      self.isModalDataLoading = true
      self.personalisedTargets = personalisedTargets
      if (self.personalisedTargets?.activeTargets.length) {
        self.isPersonalisedTargetAvailable = true
      }
      const activeTarget = personalisedTargets.activeTargets?.find((target) => !target.isSeen)
      if (activeTarget) {
        self.personalisedModalTargetIdToBeSeen = activeTarget?.targetId
        self.personalisedTargetModalData = activeTarget
        self.isPersonalisedTargetModalSeen = false
        self.isModalDataLoading = false
      }
    }
    if (currentLBWinnings) {
      self.currentLBWinnings = currentLBWinnings
    } else {
      self.currentLBWinnings = null
    }
    self.showTournamentLeaderboard = showTournamentLeaderboard
  },

  updateSelectedStateName: (state: string) => {
    const updatedAddress = { ...self.addressProof.address, state }
    self.addressProof = { ...self.addressProof, address: updatedAddress }
  },

  updateMyMissionEarnedCoins: (data) => {
    data.forEach(item => {
      self.personalisedTargets.activeTargets.forEach(target => {
        if (target.targetId === +item.target_id) {
          target.totalCoinsEarned = +item.total_coins_earned
        }
      })
    })
    self.personalisedTargets = Object.assign({}, self.personalisedTargets)
  },

  updateMyMissionMilestone: (targetId) => {
    const activeTarget = self.personalisedTargets.activeTargets.find(target => target.targetId === targetId)
    if (activeTarget) {
      const { milestones } = activeTarget
      const activeMilestone = milestones.find((milestone) => milestone.coins > activeTarget.totalCoinsEarned - activeTarget.totalCoinsConsumed)
      if (activeMilestone) {
        activeTarget.activeMilestone = activeMilestone
        self.personalisedTargets = Object.assign({}, self.personalisedTargets)
        return activeMilestone
      } else {
        return null
      }
    }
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

      let isDependentDocVerified = true
      ;(config?.dependencyDoc || []).map((doc) => {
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

  getActiveTargetOnTable: (roomId: string) => {
    self.isLoadingPersonalisedTargetTablePopupData = true
    let targetId = null
    const table = self.rootStore.PokerTables.openTables.find((table) => table?.roomId === roomId)
    if (table) {
      const gameState = table?.c?.gameState
      const { isAllInFold, isZoomGame, gameBigBlind, gameSmallBlind } = gameState
      const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
      const { activeTargets } = self.personalisedTargets
      const target = activeTargets?.find((target) => {
        const { stakes, gameTypes, tournamentTypes } = target
        const isMiniGameType = gameTypes.find((gameType) => gameType.miniGamesTypeId === table.gameId)
        const isStake = stakes.find(
          (stake) =>
            +fixedToDecimal(stake.bigBlind, 2, false, false) === gameBigBlind &&
            +fixedToDecimal(stake.smallBlind, 2, false, false) === gameSmallBlind,
        )
        const isTournamentTypeId = tournamentTypes.find(tourneyType => tourneyType.tournamentTypeId === tournamentTypeId)
        if (isMiniGameType && isStake && isTournamentTypeId) {
          return target
        }
        return null
      })
      if (target) {
        targetId = target.targetId
      }
    }
    return targetId
  },

  clearUserData: () => {
    Object.keys(userInitialData).forEach((key) => {
      self[key] = userInitialData[key]
    })
    self.fbAccessToken = ''
  },

  changeUserNameStatusDetails: () => {
    self.userNameDetails = {
      isChanged: true,
      sessionCount: null,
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

  setTutorialScreenNum(screenNo: number) {
    self.tutorialScreenNo = screenNo
  },

  setSkipTutorial(status: boolean) {
    self.skipTutorial = status
  },

  getCashierRelatedData: flow(function* () {
    try {
      const params = ['personal_info', 'account_detail']
      const result = yield Api.getCashierData({ info_params: `[${params.map(item => `'${item}'`).join(',')}]` })
      const { personalInformation, password, account, kycStatus } = result?.msg || {}
      if (account) {
        self.account = account
      }
      self.isKycDone = kycStatus
      if (personalInformation) {
        self.personalInformation = { ...(self.personalInformation || {}), ...personalInformation }
      }
      self.rootStore.ChangePasswordStore.updatePasswordStatus(password?.status || 0)
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getProfileDetailsFailed', sentryLogText: 'getProfileDetailsFailed' })
    }
  }),

  /**
   *  Fetches user personal info along with other profile screen data
   */
  getProfileDetails: flow(function* (screenId: string, details: Array<string>) {
    try {
      self.isLoadingProfileDetails = true
      const data = yield Api.getProfileDetails({ info_params: `[${details.map(item => `'${item}'`).join(',')}]` })
      self.updateUserDetail(data.msg)
      self.isLoadingProfileDetails = false
      return data.msg
    } catch (error) {
      self.isLoadingProfileDetails = false
      self.rootStore.onApiError({ error, defaultError: 'getProfileDetailsFailed', sentryLogText: 'getProfileDetails' })
    }
  }),

  getKycRemainingSteps: flow(function* () {
    // try {
    //   self.isLoadingKYCDetails = true
    //   const data = yield Api.getKycStatus()
    //   self.isLoadingKYCDetails = false
    //   const { kycRemainingStep, activeMethod, addressDocuments, kycStepStatus, docDetails, invoidFail, message } = data.msg
    //
    //   self.kycRemainingSteps = {
    //     ...self.kycRemainingSteps,
    //     kycRemainingStep,
    //     activeMethod,
    //     addressDocuments,
    //     kycStepStatus,
    //     docDetails,
    //     invoidFail,
    //     message,
    //   }
    //   self.updateKycData(docDetails)
    //   self.updateKycSteps(docDetails, kycRemainingStep)
    // } catch (error) {
    //   self.isLoadingKYCDetails = false
    //   self.kycStatus = false
    //   self.rootStore.onApiError({ error, defaultError: 'getKycRemainingStepsFailed', sentryLogText: 'getKycStatus' })
    // }
    // return null
  }),

  getStatesList: flow(function* () {
    try {
      const result = yield Api.getStatesList()
      const { states } = result?.msg || {}
      self.states = states.sort((a, b) => {
        const nameA = a?.label?.toUpperCase()
        const nameB = b?.label?.toUpperCase()
        return (nameA < nameB) ? -1 : (nameA > nameB) ? 1 : 0
      })
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getStatesListFailed', sentryLogText: 'getStatesList' })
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
      self.rootStore.onApiError({ error, defaultError: 'getKycUrlFailed', sentryLogText: 'getKycUrl' })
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
        self.rootStore.onApiError({ error, defaultError: 'emailVerificationFailed', sentryLogText: 'postKycVerifyEmailOtp' })
      }
    }
  }),

  /**
   *  Update user personal info along with other profile screen data
   *  to update avatar now use : updateProfileImageDetails.
   */
  updateProfileDetails: flow(function* (payload: ObjectType, fetchData?: any) {
    try {
      self.isUpdatingProfileDetails = true
      yield Api.postProfileDetails(payload)
      const profileDetails = yield self.getProfileDetails('auto', fetchData || ['personal_info', 'username_status'])
      const { avatarImg: avatarId, activeAvatar, avatarExternalImage } = self.personalInformation

      const settings = self.rootStore.PokerTables.pokerTableSettings.currentSettings.settingOptions

      const usernameUpdated = !!payload.username

      yield self.env.lobbyConnector.setTableSettings(
        settings[SETTINGS_OPTIONS.muckHand].isSelected,
        settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
        avatarId,
        usernameUpdated,
        activeAvatar,
        avatarExternalImage,
      ) // Need to send avatar as well as table setting request to set avatar at backend

      yield self.env.lobbyConnectorOFC.setTableSettings(
        settings[SETTINGS_OPTIONS.muckHand].isSelected,
        settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
        avatarId,
        usernameUpdated,
        activeAvatar,
        avatarExternalImage,
      )

      self.isUpdatingProfileDetails = false
      self.rootStore.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.SUCCESS,
        error: 'accountApi.updateProfileDetailsSuccess',
      })
      return profileDetails
    } catch (error) {
      self.isUpdatingProfileDetails = false
      if (error?.code === ERROR_CODES.INVALID_USER_NAME) {
        return { error: error?.message }
      }
      self.rootStore.onApiError({ error, defaultError: 'updateProfileDetailsFailed', sentryLogText: 'postProfileDetails' })
      return null
    }
  }),

  /**
   *  Update user avatar to oge, nge, local.
   */
  updateProfileImageDetails: flow(function* (payload: {
    avatar_img: number
    active_avatar: ACTIVE_AVATAR
    avatar_external_image: string
  }) {
    try {
      self.isUpdatingProfileDetails = true
      let isAvatarUpdateSuccessful = false

      const {
        avatar_img: avatarId,
        active_avatar: activeAvatar,
        avatar_external_image: avatarExternalImage
      } = payload

      if (activeAvatar === ACTIVE_AVATAR.EXTERNAL) {
        const isExternalImageUpdated = yield self.uploadExternalImage({ image: avatarExternalImage })
        isAvatarUpdateSuccessful = isExternalImageUpdated
      } else {
        const isImageSetToInternal = yield self.updateInternalAvatarId({
          avatar_id: avatarId,
          active_avatar: ACTIVE_AVATAR.INTERNAL,
        })
        isAvatarUpdateSuccessful = isImageSetToInternal
      }

      if (isAvatarUpdateSuccessful) {
        // Updating User Store
        self.personalInformation.avatarImg = String(avatarId)
        self.personalInformation.activeAvatar = activeAvatar
        self.personalInformation.avatarExternalImage = avatarExternalImage

        // Setting auth store
        self.rootStore.AuthStore.setAvatarIcon(avatarId)
        self.rootStore.AuthStore.setActiveAvatar(activeAvatar)
        self.rootStore.AuthStore.setAvatarExternalImage(avatarExternalImage)

        const settings = self.rootStore.PokerTables.pokerTableSettings.currentSettings.settingOptions
        const buyInPreferences = self.rootStore.PokerTables.pokerTableSettings.currentSettings.buyInPreferences

        const requiredBuyInPreferences = {
          isDefaultBuyinAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.isSelected ? 1 : 0,
          defaultBuyInPercentage: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
          isAutoTopUpAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.isSelected ? 1 : 0,
          autoTopUpStakeThreshold: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
          autoTopUpValue: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue,
        }

        self.env.lobbyConnector.setTableSettings(
          settings[SETTINGS_OPTIONS.muckHand].isSelected,
          settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
          avatarId,
          false,
          activeAvatar,
          avatarExternalImage,
        ) // Need to send avatar as well as table setting request to set avatar at backend
        self.env.lobbyConnectorOFC.setTableSettings(
          settings[SETTINGS_OPTIONS.muckHand].isSelected,
          settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
          avatarId,
          false,
          activeAvatar,
          avatarExternalImage,
        )

        self.env.lobbyConnector.setUserAvatar(avatarId, activeAvatar, avatarExternalImage)
        self.env.lobbyConnectorOFC.setUserAvatar(avatarId, activeAvatar, avatarExternalImage)

        if (self.env.ngeMainLobbyConnector) {
          self.env.ngeMainLobbyConnector.setUserAvatar(avatarId, activeAvatar, avatarExternalImage)
        }

        self.isUpdatingProfileDetails = false

        trackEventCleverTap(TRACK_EVENTS.AVATAR_CHANGED, self.rootStore.AuthStore, { avatarId: payload.avatar_img })

        self.rootStore.PokerTables.setUserAvatar(avatarId, activeAvatar, avatarExternalImage) // Updating avatar across all open tables

        if (self.env.ngeMainLobbyConnector) {
          self.env.ngeMainLobbyConnector?.setTableSettings(
            settings[SETTINGS_OPTIONS.muckHand].isSelected,
            settings[SETTINGS_OPTIONS.showHandStrength].isSelected,
            requiredBuyInPreferences,
            self.rootStore.AuthStore.userId,
            avatarId,
            activeAvatar,
            avatarExternalImage
          ) // Need to send table setting request to set avatar at zoom server
        }

        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.updateProfilePicSuccess',
        })

        return true
      } else {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.updateProfileDetailsFailed'
        })
        return false
      }
    } catch (error) {
      self.isUpdatingProfileDetails = false
      self.rootStore.onApiError({ error, defaultError: 'updateProfileDetailsFailed', sentryLogText: 'postProfileDetails' })
      return false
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
      self.rootStore.onApiError({ error, defaultError: 'updateProfileDetailsFailed', sentryLogText: 'postProfileDetails' })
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
      self.rootStore.onApiError({ error, defaultError: 'updateAccountDetailsFailed', sentryLogText: 'postAccountDetails' })
    }
  }),

  /**
   *  Update user account info
   */
  postDocDetails: flow(function* (screenId: string, payload: ObjectType) {
    try {
      yield Api.postDocDetails(payload)
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'updateDocDetailsFailed', sentryLogText: 'postDocDetails' })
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
      self.rootStore.onApiError({ error, defaultError: 'updateKycDetailsFailed', sentryLogText: 'putUploadDocs|putUploadDocs|postDocDetails' })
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
      self.rootStore.onApiError({ error, defaultError: 'updateKycDetailsFailed', sentryLogText: 'postUploadDetails|putUploadDocs|putUploadDocs' })
      return false
    }
  }),

  initKyc: flow(function* (screenId: string, payload: any) {
    try {
      const result = yield Api.initiateKyc(payload)
      const data = result?.msg?.response?.data || []
      return data[0] || {}
    } catch (error) {
      return ({ code: error.code, message: error.message })
    }
  }),

  verifyUpi: flow(function* (screenId: string, payload: any, isFTWFlow = false) {
    const kycResponse = yield self.initKyc(screenId, payload)
    if (kycResponse && !isFTWFlow) {
      if (kycResponse.code) {
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SNACKBAR_STATUS.ERROR,
            error: kycResponse?.message,
          },
          {
            translate: false,
          }
        )
        const isStatusPending = AccountPendingErrorCodes.includes(kycResponse?.code)
        if (isStatusPending) {
          yield self.getCashierRelatedData()
        }
        return false
      } else if (kycResponse.message) {
        yield self.getCashierRelatedData()
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
        return true
      }
    }
    return kycResponse
  }),

  getUpiId: flow(function* () {
    try {
      const result = yield Api.getUpiId()
      const { upi } = result?.msg?.data || {}

      self.associatedUpi = upi
      return result?.msg?.data || {}
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getAssociatedUpiIdFailed', sentryLogText: 'getUpiId' })
    }
    return null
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
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SNACKBAR_STATUS.ERROR,
            error: data?.message,
          },
          {
            translate: false,
          },
        )
      }
      return { data, error: '' }
    } catch (apiError) {
      return { error: apiError?.message }
    }
  }),

  updatePokerShotsLastLogin: flow(function* () {
    try {
      yield Api.postPokerShotsLastLogin({ user_id: self.rootStore.AuthStore.userId })
    } catch (error) {
      ErrorHandler.addBreadcrumb(error)
    }
  }),

  getProfileQueryString: () => {
    const { firstName = '', lastName = '', email = '', mobile = '' } = self.personalInformation
    return getQueryString([
      { key: 'email', value: email },
      { key: 'fullname', value: `${firstName} ${lastName}`.trim() },
      { key: 'mobile', value: mobile },
    ])
  },

  getChatBotQueryString: () => {
    const { uuid, username, mobile, email } = self.personalInformation
    return getQueryString({
      username,
      email,
      auth_code: username,
      auth_id: uuid,
      mobile_no: mobile,
    })
  },

  uploadExternalImage: flow(function* (payload: any) {

    let preSignedUrl
    let imageName
    let uploadSuccess = false
    let avatarExternalImage = ''
    self.isUpdatingProfileDetails = true

    try {
      const { msg } = yield Api.getPresignedImageUploadUrl()
      if (msg) {
        preSignedUrl = msg?.preSignedUrl
        imageName = msg?.imageName
      }
    } catch (error) {
      Logger.log('Error in fetching presigned url', error)
    }

    if (preSignedUrl && payload.image) {
      try {
        const s3ImagePayload = {
          uri: payload.image,
          uploadUrl: preSignedUrl
        }
        const { kind } = yield Api.putUploadImage(s3ImagePayload)
        if (kind === 'ok') {
          uploadSuccess = true
        } else {
          Logger.log('S3 uploading failed')
        }

      } catch (e) {
        Logger.log('Error in uploading to S3', e)
      }
    }

    if (imageName && uploadSuccess) {
      try {
        const imageStorePayload = {
          image_name: imageName,
        }
        const { msg } = yield Api.postImageOnProfile(imageStorePayload)
        if (msg) {
          if (msg?.stored && msg?.avatarExternalImage) {
            avatarExternalImage = msg?.avatarExternalImage
          }
        }
      } catch (e) {
        Logger.log('Error in updating profile', e)
      }
    }
    self.isUpdatingProfileDetails = false
    return avatarExternalImage
  }),

  updateInternalAvatarId: flow(function* (payload: {active_avatar: ACTIVE_AVATAR.INTERNAL, avatar_id: number}) {
    try {
      self.isUpdatingProfileDetails = true
      const response = yield Api.updateInternalAvatar(payload)
      self.isUpdatingProfileDetails = false
      if (response.msg?.status === 'fail') { return false }
      if (response.kind === 'ok') {
        return true
      } else {
        return false
      }
    } catch (e) {
      Logger.log('Error in updating avatar internal image.', e)
      self.isUpdatingProfileDetails = false
      return false
    }
  })
})

const coinEnquiryActions = (self) => ({
  fetchCoinsEnquiryFiltersList: flow(function* () {
    try {
      const result = yield Api.getCoinsEnquiryFiltersList()
      const data = result?.msg || { stakes: [] }
      self.coinEnquiryBBList = data?.stakes || []
      return data
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getCoinSummaryBBListFailed', sentryLogText: 'fetchCoinsEnquiryFiltersList' })
      return false
    }
  }),

  fetchUserCoins: flow(function* () {
    if (self.filtersUpdated || !self.coinsFetched) {
      try {
        const {
          startDate,
          endDate,
          blindsFrom,
          blindsTo,
          gameTypeTexas,
          gameTypePlo4,
          gameTypePlo5,
          gameTypePlo6,
          gameFormatCashGame,
          gameFormatZoom,
        } = self.coinEnquiryFiltersEdited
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

        self.coinEnquiryFilters = { ...self.coinEnquiryFiltersEdited }
        self.totalCoins = data.msg.totalCoins
        self.isLoadingCoinsEnquiry = false
        self.coinsFetched = true
        return data.msg
      } catch (error) {
        self.isLoadingCoinsEnquiry = false
        self.rootStore.onApiError({ error, defaultError: 'userCoinEnquiryFailed', sentryLogText: 'fetchUserCoins' })
      }
    }
  }),

  /**
   *  Update user info - experienced user
   */
  postUpdateExperiencedUser: flow(function* (payload: ObjectType) {
    try {
      yield Api.postProfileUpdateExperiencedUser(payload)
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'updateExperiencedUserFailed', sentryLogText: 'updateExperiencedUserFlag' })
    }
  }),

  updateAppInstanceId: flow(function* (payload: ObjectType) {
    try {
      yield Api.postProfileDetails(payload)
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'updateProfileDetailsFailed', sentryLogText: 'postProfileDetails' })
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
  },
})

const personalisedTargetsActions = (self) => ({
  setTargetSeen: flow(function* () {
    const params: any = {
      target_id: self.personalisedModalTargetIdToBeSeen,
    }
    try {
      const result = yield Api.putTargetSeen(params)
      self.isPersonalisedTargetModalSeen = true
      self.personalisedTargetModalData = {}
      self.personalisedModalTargetIdToBeSeen = 0
      return result?.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'setTargetSeenFailed', sentryLogText: 'setTargetSeen' })
      return false
    }
  }),
})

const leaderboardWinningActions = (self) => ({
  fetchLeaderboardWinnings: flow(function* () {
    try {
      const firebaseUserData = yield Firestore.getUserData()
      if (firebaseUserData?.user_lb_winnings && firebaseUserData?.user_lb_winnings.length) {
        self.leaderboardWinningsModals = firebaseUserData.user_lb_winnings
          .filter(
            (item) =>
              item.stake === STAKE_TYPES.NANO ||
              item.stake === STAKE_TYPES.HIGH ||
              item.stake === STAKE_TYPES.MID ||
              item.stake === STAKE_TYPES.LOW ||
              item.stake === STAKE_TYPES.MICRO ||
              item.stake === STAKE_TYPES.VIP,
          )
          .slice(-3)
      }
    } catch (error) {
      // return false
    }
  }),
  clearLeaderboardWinnings: flow(function* (index) {
    try {
      const winnings = [...self.leaderboardWinningsModals]
      winnings.splice(index, 1)
      self.leaderboardWinningsModals = winnings
      yield Firestore.updateUserData({ user_lb_winnings: winnings })
    } catch (e) {
      ErrorHandler.log(`Update LeaderboardWinnings Modal ERROR ${e}`)
    }
  }),
})
const newKycActions = (self) => ({
  updateIsHyperKycFlowVisible: (value: boolean) => {
    self.isHyperKycFlowVisible = value
  },
  updateKycFetchingSteps: (steps: string[]) => {
    self.kycFetchingSteps = steps
  },
  updateKycFetchingState: (state: ObjectType) => {
    self.kycFetchingState = { ...self.kycFetchingState, ...state }
  },
  updateIsPermissionPopupVisible: (value: boolean) => {
    self.isPermissionPopupVisible = value
  },
  resetNewKycSate: () => {
    self.kycFetchingSteps = DEFAULT_FETCHING_STEPS
    self.kycFetchingState = { active: 0, loop: false }
    self.isKycApiLoading = false
    self.kycShowManualKyc = false
    self.kycIsUnableToFetch = false
    self.isHyperKycFlowVisible = false
    self.isPermissionPopupVisible = false
  },
  updateKycIsUnableToFetch: (status) => {
    self.kycIsUnableToFetch = status
  },
  updateKycShowManualKyc: (status) => {
    self.kycShowManualKyc = status
  },
  updateKycDetails: (data) => {
    const { kycActiveWorkflow, kycLastAttemptTime, kycDocDetails = {}, kycStatus } = data
    self.kycDocDetails = kycDocDetails
    self.kycActiveWorkflow = kycActiveWorkflow
    self.kycLastAttemptTime = kycLastAttemptTime
    self.isKycDone = kycStatus
  },
  getKycStatus: flow(function* () {
    try {
      const data = yield Api.getHypervergeKycStatus()
      self.updateKycDetails(data.msg)
      const { kycActiveWorkflow, kycDocDetails } = data.msg
      if (kycActiveWorkflow === KYC_WORKFLOWS.CONSENT_REQUIRED && !((self.states || []).length > 0)) {
        yield self.getStatesList()
      }
      self.kycShowManualKyc = kycActiveWorkflow === KYC_WORKFLOWS.ADDRESS_OCR && kycDocDetails.address.type !== 'aadhar'
      return data.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getKycStatusFailed', sentryLogText: 'getKycStatus' })
      return {}
    }
  }),
  processHardBannedStateDetails: flow(function* (screenId: string, payload: any) {
    try {
      const uploadUrls = yield Api.postUploadFileLink(payload.urlPayload)
      const frontImagePayload = {
        uri: payload.frontImagePayload.uri,
        uploadUrl: uploadUrls.msg.frontUrl,
      }
      yield Api.putUploadDocs(frontImagePayload)
      yield Api.postBannedState({ ...payload.verifyPayload, file_name: payload.urlPayload.front_file_name })
      yield self.getKycStatus()
      return true
    } catch (error) {
      self.rootStore.onApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'putUploadDocs|putUploadDocs|postDocDetails',
      })
      return false
    }
  }),
  processSoftBannedStateDetails: flow(function* (screenId: string, payload: any) {
    try {
      yield Api.postBannedState(payload.verifyPayload)
      yield self.getKycStatus()
      return true
    } catch (error) {
      self.rootStore.onApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'putUploadDocs|putUploadDocs|postDocDetails',
      })
      return false
    }
  }),
  postKycVerifyEmailCommon: flow(function* (screenId: string, payload: ObjectType) {
    try {
      yield Api.postKycVerifyEmailCommon(payload)
      yield self.getKycStatus()
      yield self.getProfileDetails(screenId, ['personal_info'])
      return { error: false }
    } catch (error) {
      console.log("postKycVerifyEmailCommon error", error)
      const errorMapping = {
        [ERROR_CODES.OTP_INCORRECT_V1]: 'Please enter the correct OTP sent to your device.',
        [ERROR_CODES.OTP_EXPIRED_V1]: 'This OTP has expired. Please request a new OTP.',
        [ERROR_CODES.OTP_LIMIT_EXCEED_V1]: 'You have exceeded the maximum no. of retries to verify OTP. Please try again after sometime.',
      }
      if (error?.code && Object.keys(errorMapping).includes(error.code)) {
        return { error: true, errorMessage: errorMapping[error.code] }
      } else {
        self.rootStore.onApiError({ error, defaultError: 'emailVerificationFailed', sentryLogText: 'postKycVerifyEmailOtp' })
        console.log("apiErrorConfig msg", self.rootStore.AppStaticConfigStore.apiErrorConfig[error?.code])
        return { error: true }
      }
    }
  }),
  handleGetEmailFromGoogle: flow(function* (screenId: string) {
    try {
      trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_CTA_CLICKED, self.rootStore?.AuthStore, {
        button: 'google',
      })
      self.isHyperKycFlowVisible = true
      const playServicesRes = yield GoogleSignin.hasPlayServices()
      console.log('playServicesRes', playServicesRes)
      yield GoogleSignin.signOut()
      const userInfo = yield GoogleSignin.signIn()
      console.log('userInfo', userInfo)
      return yield self.postKycVerifyEmailCommon(screenId, {
        email: userInfo?.user?.email,
        otp: '',
        type: 'token',
        token: userInfo.idToken,
      })
    } catch (error) {
      console.log("handleGetEmail error", error)
      return { error: true }
    } finally {
      self.isHyperKycFlowVisible = false
    }
  }),
  postSdkResponse: flow(function* (payload: any) {
    try {
      yield Api.postHyperKycResponse(payload)
    } catch (error) {
      self.rootStore.onApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'postDocDetails',
      })
    }
  }),
  postHyperSdkResponse: flow(function* (payload: any) {
    try {
      yield self.postSdkResponse(payload)
      yield self.getKycStatus()
    } catch (error) {
      self.rootStore.onApiError({
        error,
        defaultError: 'updateKycDetailsFailed',
        sentryLogText: 'postDocDetails',
      })
    }
  }),
  launchDigilocker: flow(function* () {
    try {
      self.updateIsHyperKycFlowVisible(true)
      const transactionId = `${self.rootStore.AuthStore.userId}-workflow_digilocker`
      const workflow = 'workflow_digilocker'
      const workflowParams = {}
      const result = yield launchHyperKyc(workflow, workflowParams, transactionId)
      self.isKycApiLoading = true
      if (['user_cancelled', 'auto_declined'].includes(result.status)) {
        self.kycFetchingSteps = FETCHING_FOR_BACK
      } else {
        self.kycFetchingSteps = AADHAAR_FETCHING_STEPS
      }
      yield self.postHyperSdkResponse({
        transaction_id: transactionId,
        status: result.status,
        workflow_id: workflow,
        ...result.details,
      })
    } catch (error) {
      console.log('error launch digilocker', error)
    } finally {
      self.isKycApiLoading = false
      self.updateIsHyperKycFlowVisible(false)
    }
  }),
  launchPanFlow: flow(function* () {
    try {
      self.kycIsUnableToFetch = false
      trackEventCleverTap(TRACK_EVENTS.KYC_PAN_FETCH_INITIATED, self.rootStore?.AuthStore, {})
      self.updateIsHyperKycFlowVisible(true)
      const { address } = self.kycDocDetails
      const transactionId = `${self.rootStore.AuthStore.userId}-workflow_ocr_pan`
      const workflow = 'workflow_ocr'
      const workflowParams = {
        documentId: 'pan',
        poaName: (address?.name || '').trim() || 'null',
        poaDOB: address.dob && address.dob !== '000-00-00' ? formatDate(address.dob, DATE_FORMAT.DD_MM_YYYY_DASH, DATE_FORMAT.YYYY_MM_DD) : 'null',
      }
      const result = yield launchHyperKyc(workflow, workflowParams, transactionId)
      self.isKycApiLoading = true
      if (['user_cancelled', 'auto_declined'].includes(result.status)) {
        self.kycFetchingSteps = FETCHING_FOR_BACK
      } else {
        self.kycFetchingSteps = PAN_FETCHING_STEPS
      }
      const { details = {} } = result
      yield self.postHyperSdkResponse({
        transaction_id: transactionId,
        status: result.status,
        workflow_id: "workflow_ocr_pan",
        ...details,
        documentId: details?.documentId || workflowParams.documentId
      })
      return result
    } catch (error) {
      console.log('error launchPanFlow', error)
      return error
    } finally {
      self.isKycApiLoading = false
      self.updateIsHyperKycFlowVisible(false)
    }
  }),
  launchCaptureSelfie: flow(function* (payload) {
    try {
      const { base64, imageUrl } = payload
      self.updateIsHyperKycFlowVisible(true)

      const isFaceMatch = self.kycDocDetails['selfie'].faceMatch
      const transactionId = `${self.rootStore.AuthStore.userId}-workflow_liveness_FM`
      const workflow = 'workflow_liveness_FM'
      const workflowParams = {
        faceMatchFlag: base64 && isFaceMatch ? 'yes' : 'no',
        base64img: base64 && isFaceMatch ? base64 : 'null',
      }
      const result = yield launchHyperKyc(workflow, workflowParams, transactionId)
      self.isKycApiLoading = true
      self.kycFetchingSteps = SELFIE_FETCHING_STEPS
      delete result.details['input_image_url']
      yield self.postHyperSdkResponse({
        transaction_id: transactionId,
        status: result.status,
        workflow_id: workflow,
        input_image_url: imageUrl,
        ...result.details,
      })
    } catch (error) {
      console.log('error launchCaptureSelfie', error)
    } finally {
      self.isKycApiLoading = false
      self.updateIsHyperKycFlowVisible(false)
    }
  }),
  launchManualFlow: flow(function* (flowType) {
    try {
      const flowMap = {
        dl: 'dl',
        voter: 'voterid',
        passport: 'passport',
      }
      self.updateIsHyperKycFlowVisible(true)
      const transactionId = `${self.rootStore.AuthStore.userId}-workflow_ocr_${flowType}`
      const workflow = 'workflow_ocr'
      const workflowParams = { documentId: flowMap[flowType], poaName: 'null', poaDOB: 'null' }
      const result = yield launchHyperKyc(workflow, workflowParams, transactionId)
      self.isKycApiLoading = true
      if (['user_cancelled', 'auto_declined'].includes(result.status)) {
        self.kycFetchingSteps = FETCHING_FOR_BACK
      } else {
        self.kycFetchingSteps = MANUAL_FETCHING_STEPS
        self.updateKycShowManualKyc(false)
      }
      const { details = {} } = result
      yield self.postHyperSdkResponse({
        transaction_id: transactionId,
        status: result.status,
        workflow_id: `workflow_ocr_${flowType}`,
        ...details,
        documentId: details?.documentId || workflowParams.documentId
      })
    } catch (error) {
      console.log('error launchManualFlow', error)
    } finally {
      self.isKycApiLoading = false
      self.updateIsHyperKycFlowVisible(false)
    }
  }),
  checkPermissionCamera: flow(function* () {
    const requiredPermissions = Device.isIOS ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
    const result = yield check(requiredPermissions)
    switch (result) {
      case RESULTS.UNAVAILABLE:
        self.rootStore.ToasterStore.showSnackbar(
          { status: SnackbarStatus.FAILURE, error: 'Camera permission not available on this device' },
          { translate: false, priority: ToasterPriority.HIGH },
        )
        return false
      case RESULTS.DENIED:
      case RESULTS.LIMITED: {
        const res = yield request(requiredPermissions)
        if (res === RESULTS.GRANTED) {
          return true
        } else {
          self.isPermissionPopupVisible = true
        }
        return false
      }
      case RESULTS.GRANTED:
        return true
      case RESULTS.BLOCKED:
      default:
        self.isPermissionPopupVisible = true
        return false
    }
  }),
})

const userViews = (self) => ({
  get isUsernameChangeAllowed() {
    return !self.userNameDetails?.isChanged && self.userNameDetails?.sessionCount && self.userNameDetails?.sessionCount < 3
  },

  get isSupportCallAllowed() {
    const { supportConfig } = self.rootStore.AppStaticConfigStore
    if (self.personalInformation?.supportCallAllowed && supportConfig?.supportCallTimings) {
      const startTimeSeconds = formatHMSToSec(supportConfig.supportCallTimings.startTime)
      const endTimeSeconds = formatHMSToSec(supportConfig.supportCallTimings.endTime)
      const currentTimeSeconds = formatHMSToSec(getFormattedCurrentDateTime(DATE_FORMAT.HH_mm_ss))

      if (startTimeSeconds > endTimeSeconds) {
        return !(currentTimeSeconds < startTimeSeconds && currentTimeSeconds > endTimeSeconds)
      } else {
        return currentTimeSeconds > startTimeSeconds && currentTimeSeconds < endTimeSeconds
      }
    }
    return false
  },

  get filtersCount() {
    const counts: any = {
      blinds: 0,
      gameType: 0,
      gameFormat: 0,
      date: 1,
      total: 1,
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
  },

  get filtersUpdated() {
    let areFiltersUnchanged = true
    Object.keys(self.coinEnquiryFiltersEdited).forEach((filterKey) => {
      areFiltersUnchanged = areFiltersUnchanged && self.coinEnquiryFiltersEdited[filterKey] === self.coinEnquiryFilters[filterKey]
    })

    return !areFiltersUnchanged
  },
})

export const UserModel = types
  .model('UserDetailsStore')
  .extend(withEnvironment)
  .extend(withRootStore)
  .actions(userActions)
  .actions(fbProfileActions)
  .actions(personalisedTargetsActions)
  .actions(coinEnquiryActions)
  .actions(leaderboardWinningActions)
  .actions(newKycActions)
  .volatile(() => ({ ...userInitialData }))
  .props(userProps)
  .views(userViews)
