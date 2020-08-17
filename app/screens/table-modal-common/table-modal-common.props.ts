export interface ModalCommonProps {
  /**
   * Array of buttons
   */
  showButtons?: Array<string>

  /**
   * Visibility of popup
   */
  visible: boolean

  /**
   * Function to toggle visible state of modal.
   */
  toggleModal: () => void
}
