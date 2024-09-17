
export interface OtpViewProps {
  viewType?: 'box' | 'underline'
  isFocused?: boolean
  username?: string
  password?: string
  onOTPFilled?: (value: string) => void
  message?: string
  autoFocussed?: boolean
  isOpen?: boolean
  isForcedDark?: boolean
  isEmailOtp?: boolean
}
