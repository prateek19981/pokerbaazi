import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolCourseProgressCardProps {
  onPress?: () => void,
  style?: StyleProp<ViewStyle>
  source?: any,
  courseTitle?: string,
  videoCount?: number,
  quizCount?: number,
  courseProgress?: number
}
