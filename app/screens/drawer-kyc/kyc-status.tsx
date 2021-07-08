import PendingNextStep from './assets/pending-next-step.svg'
import Pending from './assets/pending.svg'
import DoneWhiteCheck from './assets/done-white-check.svg'
import AlertIcon from './assets/alert-triangle.svg'
import { colors } from '@theme'

export const STEPS = {
  pending: { icon: PendingNextStep, status: '(Pending)' },
  review: { icon: PendingNextStep, status: '(Pending)' },
  'not_started': { icon: Pending, status: 'Pending' },
  failed: { icon: AlertIcon, status: '(Failed)' },
  rejected: { icon: AlertIcon, status: '(Failed)' },
  success: { icon: DoneWhiteCheck, status: '(Verified)' },
}

export const KYC_PROCESS = {
  MANUAL: 'manual',
  INVOID: 'invoid',
}

export const DOCUMENT_TYPE = {
  AADHAAR_CARD: 'aadhaar',
  VOTER_ID: 'voter_id',
  DRIVING_LICENSE: 'dl',
}

export const KYC_STATUS = {
  NOT_STARTED: 'NOT STARTED',
  PENDING: 'PENDING',
  SUCCESS: 'APPROVED',
}

export const KYC_STEP_STATUS = {
  PENDING: 'pending',
  REVIEW: 'review',
  SUCCESS: 'success',
  FAILED: 'failed',
  REJECTED: 'rejected',
}

export const KYC_BUTTON = {
  START: {
    key: 'START',
    text: 'START YOUR KYC NOW',
    color: colors.palette.green22,
  },
  RETRY: {
    key: 'RETRY',
    text: 'RETRY WITH OTHER OPTIONS',
    color: colors.palette.green22,
  },
  EMAIL_PENDING: {
    key: 'EMAIL_PENDING',
    text: 'VERIFY YOUR EMAIL FIRST',
    color: 'red',
  },
  PAN_PENDING: {
    key: 'PAN_PENDING',
    text: 'VERIFY PAN CARD AND COMPLETE KYC',
    color: colors.palette.green22,
  },
  ACCOUNT_PENDING: {
    key: 'ACCOUNT_PENDING',
    text: 'VERIFY BANK A/c AND COMPLETE KYC',
    color: colors.palette.green22,
  },
  ADDRESS_RETRY: {
    key: 'ADDRESS_RETRY',
    text: 'RETRY ADDRESS VERIFICATION',
    color: colors.palette.green22,
  },
  PAN_RETRY: {
    key: 'PAN_RETRY',
    text: 'RETRY PAN CARD VERIFICATION',
    color: colors.palette.green22,
  },
  ACCOUNT_RETRY: {
    key: 'ACCOUNT_RETRY',
    text: 'RETRY BANK A/c VERIFICATION',
    color: colors.palette.green22,
  },
  COMPLETE: {
    key: 'COMPLETE',
    text: 'VIEW YOUR DETAILS',
    color: colors.palette.cyan0F,
  },
}
