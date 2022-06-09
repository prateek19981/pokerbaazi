
interface OtpViewProps {
  isFocused?: boolean
  username?: string
  password?: string
  onOTPFilled?: (value: string) => void
  message?: string
  resetOTP?: boolean
  autoFocussed?: boolean
  isOpen?: boolean
  isForcedDark?: boolean
}
