import { ViewStyle } from 'react-native'

export interface OpenFaceItemProps {
  onPress?: (item: object) => void
  item?: OFCGameGroupType
  isLoading?: boolean
  index?: number
  isPlaceholder: boolean
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
}
