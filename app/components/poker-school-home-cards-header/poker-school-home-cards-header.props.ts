import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolHomeCardsHeaderProps {
  title?: string,
  navigationScreen?: string,
  style?: StyleProp<ViewStyle>
  showRedirection?: boolean
  onViewAllPress?:() => void
}
