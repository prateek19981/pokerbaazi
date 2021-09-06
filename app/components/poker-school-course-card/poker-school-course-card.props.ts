import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolCourseCardProps {
  onPress?: () => void,
  style?: StyleProp<ViewStyle>
  source?: any,
  courseTitle?: string,
  videoCount?: number,
  quizCount?: number,
}
