import { TransactionType } from './transactions.constants'
import CompletedCheck from '../components/transaction-status-stepper/assets/completed-check.svg'
import FailedCheck from '../components/transaction-status-stepper/assets/failed-check.svg'
import InprogressCheck from '../components/transaction-status-stepper/assets/inprogress-check.svg'
import PendingCheck from '../components/transaction-status-stepper/assets/pending-check.svg'
import { colors } from '@theme'

export enum SelectionPaymentType{
  WALLET = 'wallet',
  NETBANKING = 'netbanking',
  CREDIT = 'CREDIT',
  UPI = 'upi',
  DEBIT = 'DEBIT'
}
export enum PaymentMethodModes {
  CC = 'CC',
  DC = 'DC',
  WALLET = 'WALLET',
  UPI = 'UPI',
  NETBANKING = 'NETBANKING',
}

export enum PaymentMethods {
  CARD = 'card',
  UPI = 'upi',
  NETBANKING = 'netbanking',
  WALLET = 'wallet',
  NONE = 'none',
}

export enum PaymentMethodSections {
  AIC = 'AIC',
  RECOMMENDED = 'RECOMMENDED',
  CARD = 'CARD',
  WALLET = 'WALLET',
  UPI = 'UPI',
  NETBANKING = 'NETBANKING',
}

export enum PaymentModes {
  PAYU = 'payu_seamless',
  CASHFREE = 'cashfree',
  PAYTM = 'paytm',
  JUSPAY = 'juspay',
  RAZORPAY = 'razorpay',
  NONE = 'none',
}

export enum TransactionSuccessRate {
  DOWN = 'DOWN',
  GOOD = 'GOOD',
  FLUCTUATE = 'FLUCTUATE'
}

export enum PaymentStatus {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
  REFUND_INITIATED = 'refund initiated',
  REFUND_SUCCESS= 'refund success',
  IN_PROCESS = 'in-process',
  IN_PROCESS1 = 'in_process',
  REJECTED='rejected',
  REVERTED ='reverted'

}

export enum WithdrawStepper{
  WITHDRAWAL_PLACED ='Withdrawal Placed',
  UNDER_APPROVAL ='Under Approval',
  APPROVAL_FROM_BANK = 'Approval From Bank',
  DECLINED_BY_US = 'Declined By Us',
  UNDER_APPROVAL_FROM_BANK = 'Under Approval From Bank',
  DECLINED_BY_BANK = 'Declined By Bank',
  APPROVED_BY_US = 'Approved By Us',
  APPROVED_BY_BANK = 'Approved By Bank',

}

export enum UserActions {
  USER_ABORTED = 'USER_ABORTED',
}

export enum WithdrawalType {
  INSTANT = 'instant',
  NORMAL = 'normal'
}

export const DEPOSIT_TIMEOUT = ((15 * 60) + 1) * 1000 // 5 minutes 1 second
export const STATUS_POLLING_INTERVAL = 5 * 1000 // 5 second
export const INSTANT_WITHDRAWAL_TIMEOUT = (10 * 60) * 1000 // 10 minutes
export const NUDGE_INITIATED_DATE = '2024-03-20 00:00:00'

export const PaymentNudgeConfig = {
  // Status for Deposit transactions
  [`${PaymentStatus.PENDING}_${TransactionType.DEPOSIT}_`]: {
    title: 'Deposit In Progress',
    desc: 'Deposit status will get updated in'
  },
  [`${PaymentStatus.SUCCESS}_${TransactionType.DEPOSIT}_`]: {
    title: 'Deposit Successful',
    desc: 'Your Amount has been successfully added.'
  },
  [`${PaymentStatus.FAILED}_${TransactionType.DEPOSIT}_`]: {
    title: 'Deposit Failed',
    descWithID: 'If the money was deducted from your bank account, please contact your bank with above Transaction ID.',
    desc: 'If money was deducted from your bank account, kindly contact your bank'
  },

  // Status for Standard Withdraw transactions
  [`${PaymentStatus.PENDING}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Placed',
    desc: 'If money does not get credited to your bank account within the next 48 hrs, please contact your bank with the Transaction ID (click on View Details to see ID).'
  },
  [`${PaymentStatus.PENDING}_${TransactionType.WITHDRAWALS}_`]: {
    title: 'Withdrawal Placed',
    desc: 'If money does not get credited to your bank account within the next 48 hrs, please contact your bank with the Transaction ID (click on View Details to see ID).'
  },
  [`${PaymentStatus.IN_PROCESS}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Approved',
    desc: 'If money does not get credited to your bank account within the next 48 hrs, please contact your bank with the Transaction ID (click on View Details to see ID).'
  },
  [`${PaymentStatus.SUCCESS}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Successful',
    desc: 'Your Amount has been successfully credited.'
  },
  [`${PaymentStatus.FAILED}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Failed'
  },
  [`${PaymentStatus.REJECTED}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Failed',
    rejectedTitle: 'Withdrawal Declined',
    desc: 'Transaction failed due to some technical issue from your bank server\'s end. Amount has been refunded to your PB wallet. Please try placing another withdrawal.',
    rejectedDesc: 'Apologies! Your standard withdrawal request has been declined. Please contact our Player Relations team with the Reference Number (click on View Details to see Number).'
  },

  // Status for Instant Withdraw transactions
  [`${PaymentStatus.IN_PROCESS}_${TransactionType.WITHDRAWALS}_${WithdrawalType.INSTANT}`]: {
    title: 'Withdrawal In Progress',
    desc: 'If money doesn\'t get credited to your account in 10 min, we\'ll refund the fee to your PB wallet.',
    descWithoutFee: 'Instant withdrawal fee refunded to your PB wallet.',
    descAfterTatBreached: 'Instant withdrawal pending from your bank\'s end.',
    descFraud: 'Your instant withdrawal is under internal verification.'

  },
  [`${PaymentStatus.PENDING}_${TransactionType.WITHDRAWALS}_${WithdrawalType.INSTANT}`]: {
    title: 'Withdrawal In Progress',
    desc: 'If money doesn\'t get credited to your account in 10 min, we\'ll refund the fee to your PB wallet.',
    descWithoutFee: 'Instant withdrawal fee refunded to your PB wallet.',
    descAfterTatBreached: 'Instant withdrawal pending from your bank\'s end.',
    descFraud: 'Your instant withdrawal is under internal verification.'

  },
  [`${PaymentStatus.FAILED}_${TransactionType.WITHDRAWALS}_${WithdrawalType.INSTANT}`]: {
    title: 'Withdrawal Failed',
    desc: 'Withdrawal declined and amount refunded to PB Wallet.'
  },
  [`${PaymentStatus.REJECTED}_${TransactionType.WITHDRAWALS}_${WithdrawalType.INSTANT}`]: {
    title: 'Withdrawal Failed',
    rejectedTitle: 'Withdrawal Declined',
    desc: 'Transaction failed due to some technical issue from your bank server\'s end. Amount has been refunded to your PB wallet. Please try placing another withdrawal.',
    rejectedDesc: 'Apologies! Your instant withdrawal request has been declined. Please contact our Player Relations team with the Reference Number (click on View Details to see Number).'

  },
  [`${PaymentStatus.SUCCESS}_${TransactionType.WITHDRAWALS}_${WithdrawalType.INSTANT}`]: {
    title: 'Withdrawal Successful',
    desc: 'Amount has been successfully credited to your account'
  },
  [`${PaymentStatus.REVERTED}_${TransactionType.WITHDRAWALS}_${WithdrawalType.NORMAL}`]: {
    title: 'Withdrawal Reverted',
    desc: 'This withdrawal was reverted by you on '
  },

  [`${PaymentStatus.REFUND_INITIATED}_${TransactionType.DEPOSIT}_`]: {
    title: 'Deposit Failed',
    descWithID: 'If the money was deducted from your bank account, please contact your bank with above Transaction ID.',
    desc: 'If money was deducted from your bank account, kindly contact your bank'
  },
  [`${PaymentStatus.REFUND_SUCCESS}_${TransactionType.DEPOSIT}_`]: {
    title: 'Deposit Failed',
    descWithID: 'If the money was deducted from your bank account, please contact your bank with above Transaction ID.',
    desc: 'If money was deducted from your bank account, kindly contact your bank'
  }

}

export const calculateStepper = (prevStatus: string | undefined, status: string | undefined): ObjectType => {
  const iconList = []
  const statusList = []
  const statusLineColor = []
  let showDate = false
  if (status === PaymentStatus.PENDING) {
    showDate = true
    iconList.push(InprogressCheck)
    iconList.push(PendingCheck)

    statusLineColor.push(colors.palette.blue67)
    statusLineColor.push(colors.palette.grey909)

    statusList.push(WithdrawStepper.UNDER_APPROVAL)
    statusList.push(WithdrawStepper.APPROVAL_FROM_BANK)
  } else if (status === PaymentStatus.IN_PROCESS || status === PaymentStatus.IN_PROCESS1) {
    showDate = true
    iconList.push(CompletedCheck)
    iconList.push(InprogressCheck)

    statusLineColor.push(colors.palette.green0F)
    statusLineColor.push(colors.palette.blue67)

    statusList.push(WithdrawStepper.APPROVED_BY_US)
    statusList.push(WithdrawStepper.UNDER_APPROVAL_FROM_BANK)
  } else if (status === PaymentStatus.REJECTED && prevStatus === PaymentStatus.PENDING) {
    iconList.push(FailedCheck)
    iconList.push(PendingCheck)

    statusLineColor.push(colors.palette.redE1B)
    statusLineColor.push(colors.palette.grey909)

    statusList.push(WithdrawStepper.DECLINED_BY_US)
    statusList.push(WithdrawStepper.APPROVAL_FROM_BANK)
  } else if (status === PaymentStatus.REJECTED && prevStatus === PaymentStatus.IN_PROCESS) {
    iconList.push(CompletedCheck)
    iconList.push(FailedCheck)

    statusLineColor.push(colors.palette.green0F)
    statusLineColor.push(colors.palette.redE1B)

    statusList.push(WithdrawStepper.APPROVED_BY_US)
    statusList.push(WithdrawStepper.DECLINED_BY_BANK)
  } else {
    iconList.push(CompletedCheck)
    iconList.push(CompletedCheck)

    statusLineColor.push(colors.palette.green0F)
    statusLineColor.push(colors.palette.green0F)

    statusList.push(WithdrawStepper.APPROVED_BY_US)
    statusList.push(WithdrawStepper.APPROVED_BY_BANK)
  }

  return [iconList, statusList, showDate, statusLineColor]
}

export enum BottomSpace {
  SheetClosed = 'SheetClosed',
  SheetOpenAllBreakupClosed = 'SheetOpenAllBreakupClosed',
  SheetOpenOnlyProcessingBreakupClosed = 'SheetOpenOnlyProcessingBreakupClosed',
  SheetAllOpen = 'SheetAllOpen'
}

export const getBlockedOptions = (list: ObjectType): ObjectType => (list || []).filter((option) => option.isDown).map((option) => option.name)

export const getFluctuateOptions = (list: ObjectType): ObjectType => (list || []).filter((option) => option.isFluctuate).map((option) => option.name)
