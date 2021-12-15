import { StyleProp, ViewStyle } from 'react-native'

export interface PokerSchoolCourseVideoCardProps {
  containerStyle?: StyleProp<any>,
  onPress?: () => void,
  lessonTitle?: string,
  lessonNumber?: string,
  duration?: string,
  videoProgress?: number
  videoStatus?: boolean
}
