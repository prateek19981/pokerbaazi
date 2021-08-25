import React from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { CourseCardProps } from './course-card.props'
import { styles } from './course-card.style'
import { CustomImage } from '@components'
import { colors, Icon } from '@theme'

export const CourseCard: React.FunctionComponent<CourseCardProps> = props => {
  const {
    onPress,
    source,
    courseTitle,
    videoCount,
    quizCount,
  } = props

  return (
    <TouchableOpacity style={styles.Container} onPress={onPress}>
      <CustomImage source={source}
        style={styles.Thumbnail} />
      <View style={styles.DetailContainer}>
        <Text numberOfLines={2} style={styles.LessonTitle}>{courseTitle}</Text>
        <View style={styles.ArrowContainer}>
          <Text style={styles.LessonNumber}>{videoCount} Videos | {quizCount} Quizes</Text>
          <Icon name={'more-arrow'} size={12} color={colors.palette.black41} />
        </View>
      </View>
    </TouchableOpacity>
  )
}
