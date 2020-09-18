export interface ModalCommonProps {
  /**
   * Array of buttons.
   */
  showButtons?: Array<string>

  // /**
  //  * Visibility of popup.
  //  */
  // visible: boolean

  /**
   * Function for text and button handler with label.
   */
  showCommonPopup: { buttons: { label: string; handler: () => void }[]; header: string; description: string }

  /**
   * Close modal callback.
   */
  onCloseModal: () => void
}
