import React, { memo } from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { LessonCardProps } from './lesson-card.props'
import { styles } from './lesson-card.style'
import { CustomImage } from '@components'

export const LessonCard: React.FunctionComponent<LessonCardProps> = memo((props: LessonCardProps) => {
  const {
    onPress,
    source,
    lessonTitle,
    lessonNumber,
    duration,
  } = props

  return (
    <TouchableOpacity style={styles.Container} onPress={onPress}>
      <CustomImage source={source}
        style={styles.Thumbnail} />
      <View style={styles.DetailContainer}>
        <Text numberOfLines={2} style={styles.LessonTitle}>{lessonTitle}</Text>
        <Text style={styles.LessonNumber}>{lessonNumber}</Text>
        <Text style={styles.Duration}>{duration}</Text>
      </View>

    </TouchableOpacity>
  )
})
