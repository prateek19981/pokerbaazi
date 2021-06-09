export interface ModalOtpProps {
  /**
   * Visibility of popup
   */
  enabled: boolean

  // /**
  //  * Close modal callback
  //  */
  // onCloseModal: () => void

  /**
   * User phone no
   */
  phoneNo: string

  /**
   * Email address
   */
  email: string

  /**
   * Callback
   */
  onOTPSubmit: (value: any) => any

  /**
   * Callback to fire on resend
   */
  onResend: () => any

  /**
   * Callback to fire on swipe
   */
  onClose?: () => any

  /**
   * to check if OTP is incorrect
   */
  isIncorrectOtp?: boolean
/**
 * to show loader on submit otp button
 */
  isLoading?: boolean
}
