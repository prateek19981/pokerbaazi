export interface PokerModalBuyInComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  onModalHide: () => void
  onPress: (buyInAMount) => void
  isLoading: boolean
}
