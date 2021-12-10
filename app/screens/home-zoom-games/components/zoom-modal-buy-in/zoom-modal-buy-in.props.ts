export interface PokerModalBuyInComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  onModalHide: (leaveLobby: boolean) => void
  onPress: (buyInAMount) => void
  isLoading: boolean
}
