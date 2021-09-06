import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolHomeFreeLessonsProps {
  thumbnailSource?: any,
  lesson?: () => void,
  gameType?: string,
  audience?: string,
  duration?: string,
  title?: string,
  style?: StyleProp<ViewStyle>
}
