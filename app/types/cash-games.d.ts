enum COIN_TYPE {
  PRACTICE = 2,
  CASH = 1
}

type CashGameGroupType = {
  coinTypeId: COIN_TYPE
  newGameEngine?: boolean
  configId: number
  lobbyId: number
  roomName: string
  isRit?: boolean
  id?: number | string
  listType?: string
  gameId: number
  coinType: number
  bigBlind: number
  smallBlind: number
  playersCount: number
  minBuyIn: number
  gameTitle?: string
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
  gameType?: string
  lbPrize?: number
  rit?: boolean
  turbo?: boolean
  rabbit?: boolean
  replayer?: boolean
  anonymous?: boolean
  flashItemPlayersCount?: number
  joinedUserCount: number
  hasFlashStake?: boolean
  miniGameTypeId: number
  isBombpot?: boolean
  isFixedHandBombpot?: boolean
  serverAddress: string
  isAutoJoinEnabled: boolean
  isEvChopAllowed?: boolean
  tableSize: number
  onlyBombPot: boolean
  configIds: number[]
}

interface CashGameTableType {
  averageStack: number
  bigBlind: number
  coinTypeId: number
  configId: number
  currentPlayersCount: number
  gameId: number
  gameType: string
  id: string
  isAnonymous: boolean
  isPrivate: boolean
  isRit: boolean
  isEVChopAllowed: boolean
  isBombpot: boolean
  isDoubleBoard: boolean
  runId: number
  isTurbo: boolean
  joinedUserCount: number
  listType: string
  lobbyId: number
  maxBuyIn: number
  maxPlayersCount: number
  maxSize: number
  minBuyIn: number
  minSize: number
  miniGameTypeId: number
  newGameEngine: boolean
  playersCount: number
  roomId: string
  roomName: string
  runItTwice: boolean
  serverAddress: string
  serverId: number
  serverUrl: string
  smallBlind: number
  straddle: boolean
  tableId: number
  tableSize: number
  tourneyId: number
  uniquePlayerId: number
  zoomConfigId: number
  showFlashFooter?: boolean
  tableName?: string
  coinType?: number
  iRitOptions: number[]
}

interface OFPGameTableType {
  fantasyGroupId: number
  pointValue: number
  lobbyId: number
}
