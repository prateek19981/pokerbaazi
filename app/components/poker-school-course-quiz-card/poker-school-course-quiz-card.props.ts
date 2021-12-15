import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolCourseQuizCardProps {
  title?: string,
  question?: string,
  quizStatus?: string,
  containerStyle?: StyleProp<any>,
  onPress?: () => void,
  quizProgress?: number
}
