import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolFilterButtonsProps {
  filters?: Array<{ title, name, type?: string }>
  setDataFilter?: (arg) => void
  style?: StyleProp<ViewStyle>
  onPress?: (arg) => void
  reloading?: boolean
  focused?: boolean
}
