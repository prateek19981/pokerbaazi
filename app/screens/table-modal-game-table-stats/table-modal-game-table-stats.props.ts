export interface ModalGameTableStatsProps {
  /**
   * Visibility of popup
   */
  visible: boolean

  /**
   * Function to toggle visible state of modal.
   */
  toggleModal: (arg) => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
