import { GestureResponderEvent } from 'react-native'

export interface CashierTransferFundsProps {
  onTap?: (e: GestureResponderEvent) => void
  totalCashBalance?: number
  withDrawableAvailableBalance?: number
  lockedBalance?: number
  kycStatus?: string
  bankAccountDetails?: string
}
