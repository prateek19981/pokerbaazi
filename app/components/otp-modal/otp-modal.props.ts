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
  onOTPSubmit: (value: string) => void

  /**
   * Callback to fire on resend
   */
  onResend: () => void

  /**
   * Callback to fire on swipe
   */
  onClose?: () => void

  /**
   * to check if OTP is incorrect
   */
  isIncorrectOtp?: boolean

  /**
 * to show loader on submit otp button
 */
  isLoading?: boolean
}
