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
      isDisabled: true,
      documentStatus: KycDocStatus.NOT_STARTED,
      accountNumber: '',
      ifscCode: '',
      documentComment: '',
      bankName: ''
    },
  },
  kycButton: KYC_BUTTON.START,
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
  kycRemainingSteps: {
    kycRemainingStep: 0,
    status: '',
    message: ''
  },
}

export const PokerInsuranceData = {
  coins: 300,
  percentLeft: 15,
  stepProgress: [{ date: '29.34.2002', label: '15%', money: '2000', status: 'unclaimed' }],
}

export const PromoCardStoreData = {
  appliedPromoCode: '',
  currentPage: 0,
  isLoading: false,
  numberOfPages: 0,
  promoCards: [],
}

export const KycStep = {
  address: 0,
  pan: 1,
  bank: 2
}
