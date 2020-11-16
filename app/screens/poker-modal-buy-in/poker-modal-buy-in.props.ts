export interface PokerModalBuyInProps {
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

export interface PokerModalBuyInComponentProps {
  resetTimer: () => void
  unReserveSeat: () => Promise<void>
  joinGame: (arg1, arg2) => Promise<void>
  gameBigBlind: number
  gameSmallBlind: number
  gameTitle: string
}
