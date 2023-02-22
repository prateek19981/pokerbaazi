export interface HomeCashGamesItemInterface {
    id?: number,
    gameId?: number,
    coinType?: number,
    bigBlind?: number,
    smallBlind?: number,
    playersCount?: number,
    minBuyIn?: number,
    gameTitle? : string
  }

export interface ListItemProps {
    onPress?: (item: object) => void
    item?: HomeCashGamesItemInterface
    isLoading?: boolean
    index?: number
    sharePrivateTable: (item: any) => void,
    isShareableContent?: boolean,
    modalShow: (id: any) => void,
  }
