import { GAME_LIST_TYPE } from '@constants'
import { MutableRefObject } from 'react'
import { ActivityIndicator, View } from 'react-native'

export interface LobbyBuyInModalComponentProps {
  bigBlind: number
  smallBlind: number
  gameId: number
  lobbyId: number
  onModalHide: (handleModal?: boolean) => void
  onPress: (buyInAmount) => void
  buyInData: any
  handleBuyInData: any
  modalLoaderRef: MutableRefObject<ActivityIndicator>
  modalLoaderContainerRef: MutableRefObject<View>
  displayLoader: boolean
  keyboardVerticalOffset: number
  listType: GAME_LIST_TYPE
  screenName: string
}
