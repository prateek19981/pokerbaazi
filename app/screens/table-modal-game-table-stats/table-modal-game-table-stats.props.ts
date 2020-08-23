export interface ModalGameTableStatsProps {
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
