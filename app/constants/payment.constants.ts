export enum PaymentMethods {
  CARD = 'card',
  UPI = 'upi',
  NETBANKING = 'netbanking',
  WALLET = 'wallet',
  NONE = 'none',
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
  FAILED = 'failed'
}
