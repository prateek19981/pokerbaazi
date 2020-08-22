export interface ModalTopUpProps {
  /**
   * User balance
   */
  balance?: string

  /**
   * Title
   */
  title?: string

  /**
   * Visibility of popup
   */
  visible: boolean

  /**
   * Function to toggle visible state of modal.
   */
  toggleModal: (value: boolean) => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
