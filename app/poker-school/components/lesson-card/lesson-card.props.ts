import { StyleProp, ViewStyle } from 'react-native'

export interface LessonCardProps {
  onPress?: () => void,
  style?: StyleProp<ViewStyle>
  source?: any,
  lessonTitle?: string,
  lessonNumber?: string,
  duration?: string,
}
