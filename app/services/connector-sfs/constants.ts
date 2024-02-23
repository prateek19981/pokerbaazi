export const ACTION_ID = {
  Check: 3,
  Call: 4,
  Fold: 7,
  Raise: 5,
  AllIn: 6,
}

export const SITOUT_MESSAGE_ID = {
  AutoSitOut: 7,
}

export enum HAND_RANK {
  HighCard = 'High card',
  Pair = 'One pair',
  TwoPair = 'Two pair',
  ThreeOfAKind = 'Three of a kind',
  Straight = 'Straight',
  Flush = 'Flush',
  FullHouse = 'Full house',
  FourOfAKind = 'Four of a kind',
  StraightFlush = 'Straight flush',
  RoyalFlush = 'Royal Flush',
}

export interface GameMessageInterface {
  id: number
  headerLabel?: string
  time?: number
  hideMessage?: boolean
  isAddOn?: boolean
  message?: string
  countDown?: number
  showLoader?: boolean
}
