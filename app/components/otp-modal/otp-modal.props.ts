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
  onSwipe?: () => any

  /**
   * Callback on backdrop press
   */
  onBackdropPress?: () => any
}
