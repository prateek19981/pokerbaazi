import { MutableRefObject } from "react"
import { ActivityIndicator, View } from "react-native"

export interface AOFModalBuyInComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  onModalHide: (handleModal?:boolean) => void
  onPress: () => void
  buyInData: any
  handleBuyInData: any
  modalLoaderRef: MutableRefObject<ActivityIndicator>
  modalLoaderContainerRef: MutableRefObject<View>
  loaderRef: MutableRefObject<ActivityIndicator>
  loaderContainerRef: MutableRefObject<View>
}
