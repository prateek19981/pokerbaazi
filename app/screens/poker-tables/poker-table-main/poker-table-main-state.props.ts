import { CardType } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

export interface PokerTableChatHistoryItemModel {
  seatId: number
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  message: string
}

export interface EvChopDetailsData {
  isAvailed?: boolean
  equity?: number
  potAmount?: number
  amountWon?: number
}

export interface PlayerSplashDetails {
  splashDropAmount: number
  splashCollectionAmount: number
  nonSplashAmount: number
}

export interface HandSplashDetails {
  splashDropAmount: number
  splashCollectionAmount: number
  isSplashDrop: boolean
  isSplashIllusion: boolean
  isMegaSplash: boolean
  isSuperMegaSplash: boolean
}

export interface ThemeColor {
  width?: number
  backgroundColor?: string
  color: string
}

export interface HandRank {
  rank: string
  isWin: boolean
}

export interface PokerTableHandHistoryPlayerDetails {
  username: string
  winType: string
  userPosition: string
  userCards: string[]
  holeCards: CardType[]
  cardFlip: boolean
  winningAmount: number
  evChopDetails?: EvChopDetailsData
  splashDetails?: PlayerSplashDetails
  handRank?: HandRank[]
  isFold?: boolean
  isMuck?: boolean
}

export interface PokerTableHandHistoryUserAction {
  username: string
  userAction: string
  userPosition: string
  amount: number
  time: string
}

export interface PokerTableHandHistoryRoundDetails {
  preFlop: PokerTableHandHistoryUserAction[]
  flop: PokerTableHandHistoryUserAction[]
  turn: PokerTableHandHistoryUserAction[]
  river: PokerTableHandHistoryUserAction[]
}

export interface PokerTableHandHistoryItemModel {
  handId: number
  numberOfPlayers: number
  hasRit: boolean
  numberOfHoleCards: number
  communityCards: CardType[]
  communityCardsRIT: CardType[]
  communityCardsDoubleBoard: CardType[]
  playerDetails: PokerTableHandHistoryPlayerDetails[]
  roundDetails: PokerTableHandHistoryRoundDetails
  totalPot: number
  bigBlind?: number
  smallBlind?: number
  totalEVChop?: number
  showEvChop?: boolean
  splashDetails?: HandSplashDetails
  ante: number
  isBombPot: boolean
  isDoubleBoard: boolean
}

export interface PokerTableUserNoteModel {
  username: string
  color: number
  message: string
}

export interface PokerTableUserSeatModel {
  seatId: number
  userId: number
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  stake: number // balance
  level: string
  state: string | null // caption
  cards: string[]
}

export interface PokerTableUserRaiseOption {
  min: number
  max: number
}

export interface PokerTableUserTurnOptions {
  callAmount: number
  fold: boolean
  check: boolean
  raise: PokerTableUserRaiseOption
}

export interface PokerTableUserAdvanceTurnOptions {
  roundMaxBet: number
  advanceBet: number
}

export interface PokerTableSitOutModel {
  sitOutAll: boolean
  sitOutTourney: boolean
  sitOutNextHand: boolean
  sitOutNextBB: boolean
  sitOutCash: boolean
}

export interface PokerTableWaitingListDetailsModel {
  showCheckbox: boolean
  joined: boolean
  userPosition: number
  usersCount: number
}

export interface PokerTableGameChipsDetailsModel {
  seatId: number
  amount: number
}

export interface PokerTableProfitLossModel {
  username: string
  userId: number
  profit: number
  buyIn: number
}

export interface PokerTableStatsModel {
  numberOfPlayedHands: number
  wonHands: number
  profit: number
  showDown: number
  noShowDown: number
  flopSeen: number
  flopSeenOnSB: number
  flopSeenOnBB: number
  flopSeenOther: number
  totalBuyin: number
}

export interface PokerTablePlayerDetails {
  rank: number
  walletAmount: number
  userName: string
  bountyAmount: number
  status: number
  tableId?: number
}

export interface PokerTableDetails {
  playerCount: number
  status: number
  maxStake: number
  minStake: number
  tourneyId: number
  tableId: number
  tableName: string
}

export interface PokerTablePrizeDetails {
  label: string
  visible: boolean
  value: string
}

export interface PokerTableStakeDetails {
  level: number
  levelPeriod: number
  smallBlind: number
  bigBlind: number
  ante: number
}

export interface PokerTableWinnerDetails {
  rank: number
  playerName: string
  winAmount: number
}

export interface PokerTableTourneyDetails {
  prizeAmount: number
  reEntries: number
  status: number
  averageStake: number
  smallestStake: number
  largestStake: number
  lateRegEndTime: number
  lateRegAvailable: boolean
  nextLevelIn: number
  nextLevel: number
  tourneyStatus: number
  tourneyName: string
  currentLevel: string
  paidPlayers: number
  entrants: number
  isBounty: boolean
  rank: string
  playersEliminated: number
  bountyCollected: number
}

export interface PokerTableTourneyStakeModel {
  level: number
  levelPeriod: number
  smallBlind: number
  bigBlind: number
  ante: number
}

export interface PokerTableMiniTourneyModel {
  tourneyDetails: PokerTableTourneyDetails
  prizeList: PokerTablePrizeDetails[]
  stakeDetails: PokerTableStakeDetails[]
  playerEntriesList: PokerTablePlayerDetails[] | null
  tableList: PokerTableDetails[] | null
  winnerList: PokerTableWinnerDetails[] | null
}

export interface PokerTableMessagesModel {
  id: number
  message: string
  headerLabel: string
  time: number | null // In secs
  hideMessage: boolean
  isAddOn: boolean | null
}

export interface PokerTableTourneyWinnerModel {
  rank: number
  amount: number
  isBounty: boolean
}

export interface PokerTableTourneyBreakModel {
  isAddOn: boolean
  message: string
  time: number | null // In secs
}

export interface PokerTableReBuyDetails {
  balance: number
  reBuyAmount: number
  doubleReBuyAmount: number | null
  reBuyChips: number | null
  isDoubleRebuy: boolean
  isAuto: boolean
  isReBuyAllowed: boolean
  time: number
  message: string
}

export interface PokerTableAddOnDetails {
  balance: number
  addOnAmount: number
  isAddOnAllowed: boolean
  message: string
  addOnChips: number
}

export interface PokerTableBountyDetails {
  earnedBountyAmount: number
  eliminatedUsersCount: number
  isBounty: boolean
}

export interface PokerTableState {

  gameId: number

  userInGame: boolean

  userSeated: boolean

  userSeats: PokerTableUserSeatModel[]

  userSeatId: number | null

  gameSmallBlind: number | null

  gameBigBlind: number | null

  gameName: string | null

  anteAmount: number | null

  userStake: number | null

  isSitOut: boolean

  isFolded: boolean

  flopState: string | null

  currentBetAmount: number

  isHandFinished: boolean

  gameTotalPotAmount: number | null

  gameNumberOfSeats: number

  isTourney: boolean

  isAutoSitout: boolean

  gameNumberOfCards: number | null

  gameAntiBankingTime: number | null

  openCards: string[]

  // Check if we really need this state
  turnSeatId: number | null

  sitOutNextHand: null

  gameReBuyAllowed: boolean

  gameAutoReBuyAllowed: boolean

  gameAutoDoubleReBuyAllowed: boolean

  gameAutoAddOnAllowed: boolean

  gameOptionAutoDoubleReBuyChecked: boolean

  gameOptionAutoReBuyChecked: boolean

  gameOptionAutoAddOnChecked: boolean

  gameOptionStraddleChecked: boolean

  gameOptionRitChecked: boolean

  gameRitAllowed: boolean

  gameStraddleAllowed: boolean

  gameAnonymous: boolean

  gameTitle: string | null

  reserveSeatTimer: number | null

  reservedSeatId: number | null

  reserveSeatMessage: null

  isTopUpAllowed: boolean

  topUpAvailabilityMessage: null

  topUpMessageStatus: null

  tourneyId: number | null

  gameType: number | null

  gameMinBuyIn: number | null

  gameMaxBuyIn: number | null

  gameTourneyStakeDetails: PokerTableStakeDetails[]

  isProgressiveBounty: boolean

  isPrivateTable: boolean

  chatMessages: PokerTableChatHistoryItemModel[]

  isFinalGame: boolean

  isBuyInOpen: boolean

  isPracticeGame: boolean

  gameHandId: number | null

  lastGameResetHandId: number | null

  tableThemeId: number

  finalTableThemeId: number

  isDealMaking: boolean

  isSng: boolean

  isFreeRollTourney: boolean

  isChatBlocked: boolean

  isZoomGame: boolean

  isJoinSimilarTableAllowed: boolean

  maxTablesPerUser: number

  isAllInFold: boolean

  removeChips: boolean

  isTutorial: boolean

  isSplashThePotEnabled: boolean
}
