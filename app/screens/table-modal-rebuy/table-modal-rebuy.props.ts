export interface TableModalRebuyProps {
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

  toggleModal: () => void

  /**
   * Table identifier to send request.
   */
  tableId: string
}
