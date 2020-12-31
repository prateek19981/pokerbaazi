import { StyleProp, ViewStyle } from 'react-native'

export interface IconCardProps {
  deck?: string
  card?: string
  deckType?: string
  style?: StyleProp<ViewStyle>
  animated?: boolean
  supportDim?: boolean
  supportHighlight?: boolean
}
