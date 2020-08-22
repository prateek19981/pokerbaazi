export interface TableModalAddonProps {
  /**
   * user balance
   */
  balance?: string

  /**
   * Visibility of popup
   */
  visible: boolean

  /**
   * Function to toggle visible state of modal.
   */
  toggleModal: (value) => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
