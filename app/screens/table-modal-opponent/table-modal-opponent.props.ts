export interface TableModalOpponentProps {
  /**
   * Visibility of popup.
   */
  visible: boolean

  /**
   * Table identifier to send request.
   */
  tableId: string

  /**
   * Seat identifier to send request.
   */
  seatId: number

  /**
   * Route from which you are opening the popup ( routeName = CashGame for CASH_GAME_LIST ) ( routeName = Tournament for TOURNAMENT_LIST ).
   */
  routeName: string

  /**
   * Function to hide modal.
   */
  onCloseModal?: () => void

  /**
   * Opponent
   */
  opponent?: boolean
}
