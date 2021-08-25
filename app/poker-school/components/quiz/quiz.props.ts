import { StyleProp, ViewStyle } from 'react-native'

export interface QuizProps{
  title?: string,
  question?: string,
  time?: number,
  quizStatus?: () => void,
  iconSize?: StyleProp<ViewStyle>,
  tileStyle?: StyleProp<any>,
  onPress?: () => void
}
