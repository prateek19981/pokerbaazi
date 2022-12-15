import { MutableRefObject } from "react"
import { ActivityIndicator, View } from "react-native"

export interface LobbyBuyInModalComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  onModalHide: (handleModal?:boolean) => void
  onPress: (buyInAmount) => void
  buyInData: any
  handleBuyInData: any
  modalLoaderRef: MutableRefObject<ActivityIndicator>
  modalLoaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
  loaderContainerRef: MutableRefObject<View>
  keyboardVerticalOffset: number
}
