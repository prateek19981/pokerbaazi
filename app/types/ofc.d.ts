type OpenFaceItemType = {
  ofcId: number
  id: number
  gameId: number
  coinType: number
  lobbyId: number
  playersCount?: number
  minBuyIn?: number
  gameTitle?: string
  maxPlayer?: number
  tournamentName: string
  pointValue?: number
  maxPlayers: number
  fantasyGroupId?: number
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
  serverId: number
  gameType: string
  serverURL: string
  isPrivate: boolean
}

type OFCGameGroupType = {
  pointValue: number
  playersCount: number
  fantasyGroupId: number
  minBuyIn: number
  tableIds: number[]
  coinType: number
  lobbyId: number
  newGameEngine?: boolean
  testID?: string
  listType: string
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
}
