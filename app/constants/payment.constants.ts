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
  GOOD = 'GOOD'
}

export enum PaymentStatus {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
  REFUND_INITIATED = 'refund initiated'
}

export enum UserActions {
  USER_ABORTED = 'USER_ABORTED',
}

export const DEPOSIT_TIMEOUT = ((15 * 60) + 1) * 1000 // 5 minutes 1 second
export const STATUS_POLLING_INTERVAL = 5 * 1000 // 5 second

export const PaymentNudgeConfig = {
  [PaymentStatus.PENDING]: {
    title: 'Payment Processing',
    desc: 'Status awaits',
    // icon: 'image_payment_in_progress',
    icon: null,
    action: '',
    showCloseIcon: true,
  },
  [PaymentStatus.SUCCESS]: {
    title: 'Payment Successful',
    desc: 'Your ₹__AMOUNT__ has been successfully added.',
    icon: 'image_payment_success',
    action: '',
    showCloseIcon: true,
  },
  [PaymentStatus.FAILED]: {
    title: 'Transaction failed',
    desc: 'Your ₹__AMOUNT__ transaction failed',
    icon: 'image_payment_failed',
    showCloseIcon: true,
    action: 'Retry',
    triggerAction: true,
  },
  [PaymentStatus.REFUND_INITIATED]: {
    title: 'Transaction failed',
    desc: 'Your ₹__AMOUNT__ transaction failed',
    icon: 'image_payment_failed',
    showCloseIcon: true,
    action: 'Retry',
    triggerAction: true,
  }
}

export enum BottomSpace {
  SheetClosed = 'SheetClosed',
  SheetOpenAllBreakupClosed = 'SheetOpenAllBreakupClosed',
  SheetOpenOnlyProcessingBreakupClosed = 'SheetOpenOnlyProcessingBreakupClosed',
  SheetAllOpen = 'SheetAllOpen'
}
