import { DEFAULT_FETCHING_STEPS } from '@constants'
import { subtractFromDate, TIME_HANDS } from '@utils'

export const defaultFilterValues = {
  blindsFrom: 0,
  blindsTo: 0,
  startDate: subtractFromDate(null, 30, TIME_HANDS.DAYS),
  endDate: new Date(),
  gameTypeTexas: false,
  gameTypePlo4: false,
  gameTypePlo5: false,
  gameTypePlo6: false,
  gameFormatCashGame: false,
  gameFormatZoom: false
}

export const userInitialData = {
  personalInformation: {
    uuid: '',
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
    avatarImg: 1,
    supportCallAllowed: false,
    userState: '',
    appInstanceId: ''
  },
  addressProof: {
    address: {
      addressFirst: '',
      addressSecond: '',
      city: '',
      state: '',
      country: '',
      pinCode: '',
      verificationStatus: 0,
      docUpdatedDate: ''
    }
  },
  account: {
    accountHolderName: '',
    accountType: '',
    accountNumber: '',
    bankName: '',
    branchName: '',
    ifscCode: '',
    docUpdatedDate: '',
    upiAccountHolderName: '',
    upi: '',
    upiStatus: '',
    bankStatus: '',
    defaultMethod: '',
    bankUpdate: {
      accountHolderName: '',
      accountNumber: '',
      ifscCode: '',
      bankName: '',
      bankStatus: '',
      createAt: ''
    },
    upiUpdate: {
      upi: '',
      upiAccountHolderName: '',
      upiStatus: '',
      createAt: ''
    }
  },
  kycStatus: true,
  personalisedTargets: { activeTargets: [] },
  personalisedTargetsV2: { activeTargets: [] },
  isPersonalisedTargetModalSeen: true,
  personalisedTargetModalData: {},
  showPersonalisedTargetTableCoinsPopup: false,
  isLoadingPersonalisedTargetTablePopupData: true,
  isModalDataLoading: true,
  totalCoins: '',
  dailyLbWinnings: 0,
  lifetimeLbWinnings: 0,
  isLoadingAicDetails: false,
  isLoadingProfileDetails: true,
  isLoadingKYCDetails: false,
  isUpdatingProfileDetails: false,
  isLoadingCoinsEnquiry: false,
  isPersonalisedTargetAvailable: false,
  states: [],
  selectedStateName: '',
  ftdBonus: {
    ftdStatus: false,
    ftdPromotionMsg: '',
    ftdFeaturedCode: ''
  },
  userNameDetails: {
    isChanged: false,
    sessionCount: null
  },
  postSignupBonusCode: {
    isBonusApplicable: false,
    bonusExpiry: ''
  },
  isUsernameUpdateConfirmationVisible: false,
  isUpdateUsernameLoading: false,
  isUpdateUsernameModalVisible: true,
  newUsername: '',
  usernameErrorMessage: '',
  coinEnquiryBBList: [],
  coinEnquiryFilters: {
    ...defaultFilterValues
  },
  coinEnquiryFiltersEdited: {
    ...defaultFilterValues
  },
  coinsFetched: false,
  personalisedModalTargetIdToBeSeen: 0,
  isCongratulationsModalVisible: false,
  tutorialScreenNo: 0,
  skipTutorial: false,
  currentLBWinnings: null,
  leaderboardWinningsModals: [],
  showTournamentLeaderboard: false,
  kycFetchingSteps: DEFAULT_FETCHING_STEPS,
  kycFetchingState: { active: 0, loop: false },
  isKycApiLoading: false,
  kycIsUnableToFetch: false,
  kycShowManualKyc: false,
  kycDocDetails: {
    email: {
      status: 'not_verified',
      emailId: ''
    },
    address: {
      documentNumber: '',
      type: '',
      status: 'not_verified',
      name: '',
      dob: '',
      documentAddress: '',
      imageUrl: '',
      docUrl: '',
      supportDocType: '',
      docComment: '',
      attemptCount: 0
    },
    pan: {
      documentNumber: '',
      status: 'not_verified',
      dob: '',
      name: '',
      docComment: '',
      attemptCount: 0
    },
    selfie: {
      status: 'not_verified',
      faceMatch: false,
      docComment: '',
      attemptCount: 0
    }
  },
  reKycDocDetails: {
    address: {
      documentNumber: '',
      type: '',
      status: 'not_verified',
      name: '',
      dob: '',
      documentAddress: '',
      imageUrl: '',
      docUrl: '',
      supportDocType: '',
      docComment: '',
      attemptCount: 0
    },
    pan: {
      documentNumber: '',
      status: 'not_verified',
      dob: '',
      name: '',
      docComment: '',
      attemptCount: 0
    },
    selfie: {
      status: 'not_verified',
      faceMatch: false,
      docComment: '',
      attemptCount: 0
    }
  },
  kycActiveWorkflow: 'email',
  kycLastAttemptTime: '',
  isHyperKycFlowVisible: false,
  isKycDone: false,
  isPermissionPopupVisible: false,
  kycExpiry: '',
  reKycWorkflow: '',
  isReKycModalOpen: false,
  reKycStatus: '',
  depositLimit: 125000,
  reKycCount: 0,
  forceAadhaar: false,
  userPartialBanned: false,
  userPartialBannedState: null,
  userPartialBannedStateId: null
}
