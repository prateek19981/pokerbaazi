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
