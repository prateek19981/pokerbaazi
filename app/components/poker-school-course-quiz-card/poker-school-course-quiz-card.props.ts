import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolCourseQuizCardProps {
  title?: string,
  question?: string,
  time?: number,
  quizStatus?: string,
  iconSize?: StyleProp<ViewStyle>,
  containerStyle?: StyleProp<any>,
  onPress?: () => void,
  source?: string,
  lessonTitle?: string,
  lessonNumber?: string,
  duration?: string,
}
