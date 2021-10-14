import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolQuizCardProps {
  title?: string,
  question?: string,
  time?: number,
  quizStatus?: string,
  iconSize?: StyleProp<ViewStyle>,
  containerStyle?: StyleProp<any>,
  onPress?: () => void
}
