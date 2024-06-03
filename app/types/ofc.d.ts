type OpenFaceItemType = {
  ofcId: number
  id?: number,
  gameId?: number,
  coinType?: number,
  playersCount?: number,
  minBuyIn?: number,
  gameTitle? : string
  maxPlayer?: number
  tournamentName?: string
  pointValue?: number
  maxPlayers?: number
  fantasyGroupId?: number
  imageUrl?: string
  imageWidth?: number
  imageHeight?: number
}

type OFCGameGroupType = {
  pointValue: number
  playersCount: number
  fantasyGroupId: number
  minBuyIn: number
  coinType: number
  newGameEngine?: boolean
  testID?: string
}
