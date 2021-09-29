import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolLessonCardProps {
  onPress?: () => void,
  style?: StyleProp<ViewStyle>
  source?: any,
  lessonTitle?: string,
  lessonNumber?: string,
  duration?: string,
  videoStatus?: boolean,
  containerStyle?: StyleProp<ViewStyle>
}
