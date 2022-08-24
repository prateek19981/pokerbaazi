import { KycDocStatus, KycScreenComponentKey } from '../../screens/drawer-kyc-stepwise/kyc-constants'
import { KYC_BUTTON } from '../../screens/drawer-kyc/kyc-status'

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
  dailyLbWinnings: 0,
  lifetimeLbWinnings: 0,
  isLoadingProfileDetails: true,
  isLoadingKYCDetails: false,
  isUpdatingProfileDetails: false,
  isLoadingCoinsEnquiry: false,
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
  coinSummaryBBList: []
}

export const UserStoreData = {
  authToken: '',
  isAuthenticated: false,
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
  supportedDocuments: [],
  dailyLbWinnings: 0,
  lifetimeLbWinnings: 0,
  kycRemainingSteps: {
    kycRemainingStep: 0,
    status: '',
    message: ''
  },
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
  coinSummaryBBList: []
}

export const KycStep = {
  address: 0,
  pan: 1,
  bank: 2
}
