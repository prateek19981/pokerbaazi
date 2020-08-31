export interface TableModalTourneyRebuyProps {
  /**
   * User balance value
   */
  balance?: string

  /**
   * Modal title
   */
  title?: string

  /**
   * For showing modal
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

  /**
   * Seat identifier to send request.
   */
  seatId: number
}
