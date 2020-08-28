export interface TableModalBountyProps {
  /**
   * (titleKey = Blind for blind tourney markup) (titleKey = ITM for Itm/bounty tourney markup)
   */
  titleKey: string

  /**
   * (blindStructure = Hand for [Hand for hand]) (blindStructure = CustomAmount for BB/SB) (blindStructure = Money for [In the money])
   */
  blindStructure?: string

  /**
   * (descriptiveText = NoPrize for [No Prize]) (descriptiveText = GreaterThanEqualFour for [ Prize (Rank >= 4)]) (descriptiveText = LessThanEqualThree for [ Prize (Rank <= 3)])
   */
  descriptiveText?: string

  /**
   *  ( tourneyBounty = true for TournamentBounty Markup )
   */
  tourneyBounty?: boolean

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
  /**
   * User place.
   */
  place: number
}
