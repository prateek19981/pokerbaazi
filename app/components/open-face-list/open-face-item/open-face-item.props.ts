import { GAME_LIST_TYPE } from '@constants'
import { ViewStyle } from 'react-native'

export interface OpenFaceItemProps {
  onPress?: (item: object) => void
  item?: OpenFaceItemType
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
}
