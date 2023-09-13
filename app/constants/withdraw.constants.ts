import { translate } from "@translate"

export enum WithdrawType {
    EMPTY = 'EMPTY',
    INITIAL = 'INITIAL',
    INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL = 'INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL',
    INSUFFICIENT = 'INSUFFICIENT',
    EXCEED = 'EXCEED',
    UPI_LIMIT_EXCEED = 'UPI_LIMIT_EXCEED',
    INSTANT_WITHDRAW_LIMIT_EXHAUST = 'INSTANT_WITHDRAW_LIMIT_EXHAUST',
    NO_ERROR = 'NO_ERROR'
}

export const WithdrawConfig = {
  [WithdrawType.EMPTY]: {
    type: WithdrawType.EMPTY,
    note: '',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INITIAL]: {
    type: WithdrawType.INITIAL,
    note: 'Instant withdrawals up to ₹__AMOUNT__.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL]: {
    type: WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL,
    note: '',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSUFFICIENT]: {
    type: WithdrawType.INSUFFICIENT,
    note: '',
    error: translate('accountApi.postWithdrawAmountInsufficientAmount'),
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.EXCEED]: {
    type: WithdrawType.EXCEED,
    note: '',
    error: translate('accountApi.postWithdrawAmountInsufficient'),
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.UPI_LIMIT_EXCEED]: {
    type: WithdrawType.UPI_LIMIT_EXCEED,
    note: 'UPI limit is ₹__AMOUNT__ per transaction. Please enter a lesser amount or select another payment method.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: false
  },
  [WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST]: {
    type: WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST,
    note: 'For amounts above ₹__AMOUNT__, the transaction will be processed by the end of next calendar day.',
    error: '',
    instantWithdraw: false,
    normalWithdraw: true
  },
  [WithdrawType.NO_ERROR]: {
    type: WithdrawType.NO_ERROR,
    note: 'Instant withdrawals up to ₹__AMOUNT__.',
    error: '',
    instantWithdraw: true,
    normalWithdraw: true
  },
}

export enum WithdrawPaymentStatus {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
  PROCESSING = 'processing',
  WITHDRAW_PLACED = 'withdraw_placed',
  REJECTED = 'rejected'
}

export const WITHDRAW_TIMEOUT = (10 + 1) * 1000 // 11 second
export const WITHDRAW_STATUS_POLLING_INTERVAL = 2 * 1000 // 2 second

export const WITHDRAW_FINAL_TIMEOUT = ((1 * 60) + 1) * 1000 // 1 minutes 1 second
export const WITHDRAW_STATUS_FINAL_POLLING_INTERVAL = 5 * 1000 // 5 second
