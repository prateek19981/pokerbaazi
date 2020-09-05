export interface PokerModalAddonProps {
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
  onCloseModal: () => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
