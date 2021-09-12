import React, { memo } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { PokerSchoolLessonCardProps } from './poker-school-lesson-card.props'
import { styles } from './poker-school-lesson-card.style'
import { CustomImage } from '../custom-image'

export const PokerSchoolLessonCard: React.FunctionComponent<PokerSchoolLessonCardProps> = memo((props: PokerSchoolLessonCardProps) => {
  const {
    onPress,
    source,
    lessonTitle,
    lessonNumber,
    duration,
    videoStatus
  } = props

  return (
    <TouchableOpacity style={styles.Container} onPress={onPress}>
      <CustomImage source={source}
        style={styles.Thumbnail} />
      <View style={styles.DetailContainer}>
        <Text numberOfLines={2} style={styles.LessonTitle}>{lessonTitle}</Text>
        <Text style={styles.LessonNumber}>{lessonNumber}</Text>
        <Text style={styles.Duration}>{duration}</Text>
        <Text>{videoStatus}</Text>
      </View>

    </TouchableOpacity>
  )
})
