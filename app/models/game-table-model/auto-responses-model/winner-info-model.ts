import { types } from 'mobx-state-tree'

/**
 * Card details.
 */
export const CardsDetails = types.model('CardsDetailsModel', {
  /**
   *  Suit of a card.
   */
  suit: types.string,

  /**
   *  Value of a card.
   */
  value: types.string,
})

/**
 * Details of cards present on table, cards user have, and the best hand cards.
 */
export const userBestHand = types.model('userBestHandModel', {
  /**
   * Seat id of winner.
   */
  playerId: types.number,

  /**
   * Index of winner.
   */
  index: types.number,

  /**
   * Win amount from pot.
   */
  winAmountFromPot: types.number,

  /**
   * Actual win amount after rake.
   */
  actualWinAmount: types.number,

  /**
   * Cards of winner.
   */
  userCards: types.optional(types.array(CardsDetails), []),

  /**
   * Table cards.
   */
  tableCards: types.optional(types.array(CardsDetails), []),

  /**
   * Best hand cards of winner.
   */
  bestHandCards: types.optional(types.array(CardsDetails), []),

  /**
   * Information of hand of winner.
   */
  handInfo: types.optional(types.string, ''),

  /**
   * Hand rank of cards of winner.
   */
  handRank: types.optional(types.string, ''),
})

/**
 * Details of winner.
 */
export const WinnerDataListDetails = types.model('WinnerDataListDetailsModel', {
  /**
   * Pot id of winner.
   */
  potId: types.number,

  /**
   * Pot amount of winner.
   */
  potAmount: types.number,

  /**
   * Pot amount of winner after rake.
   */
  potAmountAfterRake: types.number,

  /**
   * Details of all winners.
   */
  winnerList: types.optional(types.array(userBestHand), []),

  /**
   * Kicker cards of winner.
   */
  kickerCards: types.array(CardsDetails),

  /**
   * Details of winner hand.
   */
  winnersHandInfo: types.string,
})
