export interface ModalTournamentBreakProps {
  /**
   * Value of break time
   */
  breakTime?: number

  /**
   * Variable to decide which modal to show
   */
  addOnBreak?: boolean

  /**
   *  route
   */
  route?: any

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
}
