export enum KycStatus {
  KYC_COMPLETED = 0,
  ONLY_BANK_NOT_VERIFIED = 1,
  BANK_AND_PAN_NOT_VERIFIED = 2,
  ADDRESS_BANK_AND_PAN_NOT_VERIFIED = 3,
  EMAIL_ADDRESS_BANK_AND_PAN_NOT_VERIFIED = 4,
}

export enum KycScreenComponentKey {
  PAN = 'PAN',
  ADDRESS = 'ADDRESS',
  BANK = 'BANK'
}

export enum BonusReleaseDocType {
  KYC = 'kyc',
  PAN = 'pan',
  AADHAR = 'aadhaar',
  DRIVER_LICENCE = 'dl',
  VOTER_ID = 'voter_id',
  BANK = 'bank'
}

export enum AccountStatus {
  SUCCESS = 'success',
  PENDING = 'pending'
}

export const AccountPendingErrorCodes = [422338, 422314]
export const AccountErrorStatesErrorCodes = [422353, 422354]

export enum KycDocStatus {
  KYC_NOT_STARTED = 'not started',
  NOT_STARTED = 'not_started',
  SUCCESS = 'success',
  FAILED = 'failed',
  REJECTED = 'rejected',
  UPDATE = 'update',
  PENDING = 'review'
}

export const PanButtonAndErrorText = (status) => {
  switch (status) {
    case KycDocStatus.REJECTED:
    case KycDocStatus.FAILED: return {
      buttonText: 'Retry Pan Card Verification',
      errorText: ''
    }
    case KycDocStatus.PENDING: return {
      buttonText: 'Retry Pan Card Verification',
      errorText: 'Your PAN verification is in-process.'
    }
    default: return {
      buttonText: 'Submit PAN',
      errorText: ''
    }
  }
}

export const AddressButtonAndErrorText = (status) => {
  switch (status) {
    case KycDocStatus.REJECTED:
    case KycDocStatus.FAILED: return {
      buttonText: 'Retry Address Verification',
      errorText: ''
    }
    case KycDocStatus.PENDING: return {
      buttonText: 'Retry Address Verification',
      errorText: 'Your address verification is in-process.'
    }
    default: return {
      buttonText: 'Submit Address proof',
      errorText: ''
    }
  }
}

export const BankButtonAndErrorText = (status) => {
  switch (status) {
    case KycDocStatus.REJECTED:
    case KycDocStatus.FAILED: return {
      buttonText: 'Retry Bank Verification',
      errorText: ''
    }
    case KycDocStatus.PENDING: return {
      buttonText: 'Retry Bank Verification',
      errorText: 'Your bank details are being verified.'
    }
    case KycDocStatus.UPDATE: return {
      buttonText: 'VERIFY AND UPDATE BANK DETAILS',
      errorText: ''
    }
    default: return {
      buttonText: 'Verify Bank Details',
      errorText: ''
    }
  }
}

export const addressDefaultForm = {
  inputValues: {
    documentType: '',
    documentNumber: '',
    frontImageName: '',
    backImageName: '',
    dob: '',
    stateName: ''
  },
  inputValidities: {
    documentType: '',
    documentNumber: '',
    frontImageName: '',
    backImageName: '',
    dob: '',
    stateName: ''
  },
}

export const panCardDefaultForm = {
  inputValues: {
    panNumber: '',
    frontImageName: '',
  },
  inputValidities: {
    panNumber: '',
    frontImageName: '',
  },
}

export const bankAccountDefaultForm = {
  inputValues: {
    accountNumber: '',
    cAccountNumber: '',
    ifscNumber: '',
    bankName: '',
  },
  inputValidities: {
    accountNumber: '',
    cAccountNumber: '',
    ifscNumber: '',
    bankName: '',
  },
}

export const formReducer = (state, action) => {
  const updatedValues = {
    ...state.inputValues,
    [action.input]: action.value,
  }
  const updatedValidities = {
    ...state.inputValidities,
    [action.input]: action.errorMsg,
  }
  return {
    ...state,
    inputValues: updatedValues,
    inputValidities: updatedValidities,
  }
}

export const addressValidationConstraints = {
  documentType: {
    presence: {
      allowEmpty: false,
      message: '^Invalid document type',
    },
  },
  stateName: {
    presence: {
      allowEmpty: false,
      message: '^Invalid state name',
    },
  },
  documentNumber: {
    length: {
      minimum: 10,
      maximum: 17,
      message: '^Invalid document number',
    },
  },
  frontImageName: {
    length: {
      minimum: 1,
      message: '^No front image loaded!',
    },
  },
  backImageName: {
    length: {
      minimum: 1,
      message: '^No back image loaded!',
    },
  },
  dob: {
    length: {
      minimum: 8,
      message: '^Invalid date of birth',
    },
  }
}

export const panNumberConstraints = {
  panNumber: {
    format: {
      pattern: "([A-Z]){5}([0-9]){4}([A-Z]){1}$",
      message: "^Invalid pan number"
    }
  },
  frontImageName: {
    length: {
      minimum: 1,
      message: '^No front image loaded!',
    },
  }
}

export const bankAccountConstraints = {
  accountNumber: {
    length: {
      minimum: 9,
      maximum: 20,
      message: '^Invalid account number',
    },
    format: {
      pattern: "^\\d+$",
      message: "^Invalid account number"
    }
  },
  cAccountNumber: {
    length: {
      minimum: 9,
      maximum: 20,
      message: '^Account number does not match',
    },
    format: {
      pattern: "^\\d+$",
      message: "^Account number does not match"
    }
  },
  ifscNumber: {
    format: {
      pattern: "^[A-Z]{4}[0][A-Z0-9]{6}$",
      message: "^Invalid IFSC number"
    }
  },
  bankName: {
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid bank name',
    },
    format: {
      pattern: "^[a-zA-Z ]+$",
      message: "^Invalid bank name"
    }
  },
}

export const uploadDocConstraints = {
  maxSize: 5, // in Mb
  validFormats: ['jpg', 'jpeg', 'png']
}

export const formErrors = {
  biggerSizeImage: `File size is greater than ${uploadDocConstraints.maxSize} MB`,
  invalidFileType: 'File type is not supported'
}

export enum KycPaymentMethods {
  UPI = 'upi',
  BANK = 'bank',
}

export enum HYPER_KYC_STATUS {
  NOT_VERIFIED = 'not_verified',
  VERIFIED = 'verified',
  PENDING = 'pending',
  REJECTED = 'rejected',
  FAILED = 'failed',
}

export enum KYC_WORKFLOWS {
  EMAIL = 'email',
  DIGILOCKER_WORKFLOW = 'digilocker_workflow',
  PAN_OCR = 'pan_ocr',
  ADDRESS_OCR = 'address_ocr',
  SELFIE_CAPTURE = 'selfie_capture',
  ADDITIONAL_DOC_REQUIRED = 'additional_doc_required',
  CONSENT_REQUIRED = 'consent_required',
  STATUS_SCREEN = 'status_screen',
}

export enum KYC_FETCHING_TYPE {
  AADHAAR = 'aadhaar',
  PAN = 'pan',
  SELFIE = 'selfie',
  DOCUMENT_FETCHING = 'documentFetching',
  DOCUMENT_FETCHED = 'documentFetched',
  AADHAAR_FETCHED = 'aadhaarFetched',
}

export const AddressDocType = {
  AADHAAR: 'Aadhaar',
  DL: 'DL',
  VOTER: 'Voter ID',
  PASSPORT: 'Passport',
  BANNED_USER: 'Address',
}

export const addressTypeMap = {
  aadhar: AddressDocType.AADHAAR,
  voter: AddressDocType.VOTER,
  passport: AddressDocType.PASSPORT,
  dl: AddressDocType.DL,
  support: AddressDocType.BANNED_USER,
  econsent: AddressDocType.BANNED_USER,
}

export const DEFAULT_FETCHING_STEPS = {
  steps: [],
  loadingStep: 0,
}
export const AADHAAR_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.AADHAAR, KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 2,
}

export const ONLY_AADHAAR_FETCHED_STEPS = {
  steps: [KYC_FETCHING_TYPE.AADHAAR, KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.AADHAAR_FETCHED],
  loadingStep: 2,
}

export const PAN_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 1,
}

export const MANUAL_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 0,
}

export const FETCHING_FOR_BACK = {
  steps: [KYC_FETCHING_TYPE.DOCUMENT_FETCHING],
  loadingStep: 0,
}

export const SELFIE_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.SELFIE],
  loadingStep: 0,
}
