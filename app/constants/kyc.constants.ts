export enum ACCOUNT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending'
}

export const ACCOUNT_PENDING_ERROR_CODES = [422338, 422314]
export const ACCOUNT_ERROR_STATES_ERROR_CODES = [422353, 422354]

export enum KYC_DOC_STATUS {
  KYC_NOT_STARTED = 'not started',
  NOT_STARTED = 'not_started',
  SUCCESS = 'success',
  FAILED = 'failed',
  REJECTED = 'rejected',
  UPDATE = 'update',
  PENDING = 'review'
}

export const BankButtonAndErrorText = (status: string): ObjectType => {
  switch (status) {
    case KYC_DOC_STATUS.REJECTED:
    case KYC_DOC_STATUS.FAILED:
      return {
        buttonText: 'Retry Bank Verification',
        errorText: ''
      }
    case KYC_DOC_STATUS.PENDING:
      return {
        buttonText: 'Retry Bank Verification',
        errorText: 'Your bank details are being verified.'
      }
    case KYC_DOC_STATUS.UPDATE:
      return {
        buttonText: 'VERIFY AND UPDATE BANK DETAILS',
        errorText: ''
      }
    default:
      return {
        buttonText: 'Verify Bank Details',
        errorText: ''
      }
  }
}

export const bankAccountDefaultForm = {
  inputValues: {
    accountNumber: '',
    cAccountNumber: '',
    ifscNumber: '',
    bankName: ''
  },
  inputValidities: {
    accountNumber: '',
    cAccountNumber: '',
    ifscNumber: '',
    bankName: ''
  }
}

export const formReducer = (state, action) => {
  const updatedValues = {
    ...state.inputValues,
    [action.input]: action.value
  }
  const updatedValidities = {
    ...state.inputValidities,
    [action.input]: action.errorMsg
  }
  return {
    ...state,
    inputValues: updatedValues,
    inputValidities: updatedValidities
  }
}
export const bankAccountConstraints = {
  accountNumber: {
    length: {
      minimum: 9,
      maximum: 20,
      message: '^Invalid account number'
    },
    format: {
      pattern: '^\\d+$',
      message: '^Invalid account number'
    }
  },
  cAccountNumber: {
    length: {
      minimum: 9,
      maximum: 20,
      message: '^Account number does not match'
    },
    format: {
      pattern: '^\\d+$',
      message: '^Account number does not match'
    }
  },
  ifscNumber: {
    format: {
      pattern: '^[A-Z]{4}[0][A-Z0-9]{6}$',
      message: '^Invalid IFSC number'
    }
  },
  bankName: {
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid bank name'
    },
    format: {
      pattern: '^[a-zA-Z ]+$',
      message: '^Invalid bank name'
    }
  }
}

export enum KYC_PAYMENT_METHODS {
  UPI = 'upi',
  BANK = 'bank'
}

export enum HYPER_KYC_STATUS {
  NOT_VERIFIED = 'not_verified',
  VERIFIED = 'verified',
  PENDING = 'pending',
  REJECTED = 'rejected',
  FAILED = 'failed'
}

export enum KYC_WORKFLOWS {
  EMAIL = 'email',
  DIGILOCKER_WORKFLOW = 'digilocker_workflow',
  PAN_OCR = 'pan_ocr',
  ADDRESS_OCR = 'address_ocr',
  SELFIE_CAPTURE = 'selfie_capture',
  ADDITIONAL_DOC_REQUIRED = 'additional_doc_required',
  CONSENT_REQUIRED = 'consent_required',
  STATUS_SCREEN = 'status_screen'
}

export enum KYC_FETCHING_TYPE {
  AADHAAR = 'aadhaar',
  PAN = 'pan',
  SELFIE = 'selfie',
  DOCUMENT_FETCHING = 'documentFetching',
  DOCUMENT_FETCHED = 'documentFetched',
  AADHAAR_FETCHED = 'aadhaarFetched'
}

export const ADDRESS_DOC_TYPE = {
  AADHAAR: 'Aadhaar',
  DL: 'DL',
  VOTER: 'Voter ID',
  PASSPORT: 'Passport',
  BANNED_USER: 'Address'
}

export const ADDRESS_TYPE_MAP = {
  aadhar: ADDRESS_DOC_TYPE.AADHAAR,
  voter: ADDRESS_DOC_TYPE.VOTER,
  passport: ADDRESS_DOC_TYPE.PASSPORT,
  dl: ADDRESS_DOC_TYPE.DL,
  support: ADDRESS_DOC_TYPE.BANNED_USER,
  econsent: ADDRESS_DOC_TYPE.BANNED_USER
}

export const DEFAULT_FETCHING_STEPS = {
  steps: [],
  loadingStep: 0
}
export const AADHAAR_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.AADHAAR, KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 2
}

export const ONLY_AADHAAR_FETCHED_STEPS = {
  steps: [KYC_FETCHING_TYPE.AADHAAR, KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.AADHAAR_FETCHED],
  loadingStep: 2
}

export const PAN_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.PAN, KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 1
}

export const MANUAL_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.DOCUMENT_FETCHING, KYC_FETCHING_TYPE.DOCUMENT_FETCHED],
  loadingStep: 0
}

export const FETCHING_FOR_BACK = {
  steps: [KYC_FETCHING_TYPE.DOCUMENT_FETCHING],
  loadingStep: 0
}

export const SELFIE_FETCHING_STEPS = {
  steps: [KYC_FETCHING_TYPE.SELFIE],
  loadingStep: 0
}

export const ALL_SCREEN = {
  MAIN_LOADING: 'main_loading',
  LOADING: 'loading',
  DONE: 'done',
  REJECTED: 'rejected',
  INSTRUCTION: 'instruction',
  ADDRESS_OCR: 'address_ocr',
  DIGILOCKER: 'digilocker',
  BANNED_STATE: 'banned_state',
  PAN_OCR: 'pan_ocr',
  SELFIE_CAPTURE: 'selfie_capture',
  PENDING: 'pending'
}

export enum SUPPORT_DOC_TYPE {
  electricity_bill = 'Electricity Bill',
  gas_connection = 'Gas Connection Copy',
  water_bill = 'Water Bill',
  broadband = 'Broadband/Postpaid Bill',
  affidavit = 'Notarized Affidavit',
  affidavit_rent_agreement = 'Notarized Affidavit + Rent Agreement (1 file)'
}

export const RE_KYC_STATUS = {
  URGENT: 'URGENT',
  GRACE: 'GRACE',
  CRITICAL: 'CRITICAL',
  EXPIRED: 'EXPIRED'
}
