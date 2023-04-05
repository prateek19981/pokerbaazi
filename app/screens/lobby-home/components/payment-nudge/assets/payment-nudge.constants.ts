import { PaymentStatus } from '@constants'

export const PaymentNudgeConstants = {
  [PaymentStatus.PENDING]: {
    title: 'Payment processing',
    desc: 'Status awaits',
    icon: 'image_payment_in_progress',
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
  }
}
