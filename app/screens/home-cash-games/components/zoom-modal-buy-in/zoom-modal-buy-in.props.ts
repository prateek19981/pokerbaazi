import { MutableRefObject } from "react";
import { ActivityIndicator, View } from "react-native";

export interface ZoomModalBuyInComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  onModalHide: (handleModal?:boolean) => void
  onPress: (buyInAMount) => void
  isLoading: boolean
  buyInData: any
  handleBuyInData: any
  loaderRef: MutableRefObject<ActivityIndicator>
  loaderContainerRef: MutableRefObject<View>
}
