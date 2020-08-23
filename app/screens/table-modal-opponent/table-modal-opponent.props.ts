export interface TableModalOpponentProps {
  /**
   * Route from which you are opening the popup ( routeName = CashGame for CASH_GAME_LIST ) ( routeName = Tournament for TOURNAMENT_LIST ).
   */
  routeName: string

  /**
   *  ( Key = self for SELF_POPUP ) (key = opponent for OPPONENT_POPUP).
   */
  keyName: string

  /**
   * Function to hide modal.
   */
  onCloseModal?: () => void

  /**
   * User avatar press callback.
   */
  onUserAvatarPress?: () => void

  /**
   * Visibility of popup.
   */
  visible: boolean

  /**
   * Table identifier to send request.
   */
  tableId: string

  /**
   * User nick name
   */
  userNickName?: string

  /**
   * User level text
   */
  userLevelText?: string

  /**
   * Avatar image
   */
  userAvatarIcon?: string

  /**
   * Opponent
   */
  opponent?: boolean
}
