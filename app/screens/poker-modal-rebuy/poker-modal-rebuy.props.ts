export interface PokerModalRebuyProps {
  /**
   *  ( routeKey = Re-buy for [ Re-buy ]) ( routeKey = Double Re-buy for [ Double Re-buy ])
   */
  routeKey: string

  /**
   * route
   */
  route?: any

  /**
   * For showing modal
   */
  visible: boolean

  onCloseModal: () => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
