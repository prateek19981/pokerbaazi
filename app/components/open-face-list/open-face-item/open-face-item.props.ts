import { ViewStyle } from 'react-native'

export interface OpenFaceItemProps {
  onPress?: (item: object) => void
  item?: OFCGameGroupType
  isLoading?: boolean
  index?: number
  activeTableCount?: number
  isRecentlyPlayed?: boolean
  containerStyle?: ViewStyle
}
