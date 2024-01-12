import { DEFAULT_FETCHING_STEPS, KycDocStatus, KycScreenComponentKey } from '@constants'
import { subtractFromDate, TIME_HANDS } from '@utils'

import { KYC_BUTTON } from '../../screens/drawer-kyc/kyc-status'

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
    appInstanceId: ''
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
      createAt: '',
    }
  },

  kycUrl: {
    url: '',
    expiredOn: '',
    message: ''
  },
  kycStatus: true,
  kycRemainingSteps: {
    kycRemainingStep: 4,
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
        documentComment: '',
        upi: '',
        defaultMethod: '',
        bankName: ''
      }
    },
    message: '',
    invoidFail: false,
    activeMethod: '',
    addressDocuments: []
  },
  personalisedTargets: {},
  isPersonalisedTargetModalSeen: true,
  personalisedTargetModalData: {},
  showPersonalisedTargetTableCoinsPopup: false,
  isLoadingPersonalisedTargetTablePopupData: true,
  isModalDataLoading: true,
  totalCoins: '',
  supportedDocuments: [],
  dailyLbWinnings: 0,
  lifetimeLbWinnings: 0,
  isLoadingProfileDetails: true,
  isLoadingKYCDetails: false,
  isUpdatingProfileDetails: false,
  isLoadingCoinsEnquiry: false,
  isPersonalisedTargetAvailable: false,
  kycSteps: [
    { title: 'Address', status: 'pending' },
    { title: 'PAN Card', status: 'pending-next' },
    { title: 'Bank Account', status: 'pending-next' },
  ],
  kycInfo: {
    [KycScreenComponentKey.PAN]: {
      isDisabled: false,
      documentStatus: KycDocStatus.NOT_STARTED,
      documentNumber: '',
      documentComment: '',
    },
    [KycScreenComponentKey.ADDRESS]: {
      isDisabled: false,
      documentStatus: KycDocStatus.NOT_STARTED,
      documentNumber: '',
      documentSubType: '',
      documentComment: '',
    },
    [KycScreenComponentKey.BANK]: {
      isDisabled: false,
      documentStatus: KycDocStatus.NOT_STARTED,
      accountNumber: '',
      ifscCode: '',
      documentComment: '',
      bankName: ''
    },
  },
  kycButton: KYC_BUTTON.START,
  states: [],
  selectedStateName: '',
  ftdBonus: {
    ftdStatus: false,
    ftdPromotionMsg: "",
    ftdFeaturedCode: "",
  },
  userNameDetails: {
    isChanged: false,
    sessionCount: null
  },
  postSignupBonusCode: {
    isBonusApplicable: false,
    bonusExpiry: ""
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
  showTournamentLeaderboard: false
  leaderboardWinningsModals: [],
  kycFetchingSteps: DEFAULT_FETCHING_STEPS,
  kycFetchingState: { active: 0, loop: false },
  isKycApiLoading: false,
  kycIsUnableToFetch: false,
  kycShowManualKyc: false,
  kycDocDetails: {
    email: {
      status: 'not_verified',
      emailId: '',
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
    },
    pan: {
      documentNumber: '',
      status: 'not_verified',
      dob: '',
      name: '',
      docComment: '',
    },
    selfie: {
      status: 'not_verified',
      faceMatch: false,
      docComment: '',
    },
  },
  kycActiveWorkflow: 'email',
  kycLastAttemptTime: '',
  isHyperKycFlowVisible: false,
  isKycDone: false,
  isPermissionPopupVisible: false,
}

export const KycStep = {
  address: 0,
  pan: 1,
  bank: 2
}
