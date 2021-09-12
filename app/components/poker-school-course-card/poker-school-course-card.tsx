import React from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { PokerSchoolCourseCardProps } from './poker-school-course-card.props'
import { styles } from './poker-school-course-card.style'
import { CustomImage } from '../custom-image'
import { colors, Icon } from '@theme'
import { translate } from '@translate'

export const PokerSchoolCourseCard: React.FunctionComponent<PokerSchoolCourseCardProps> = props => {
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
          <Text style={styles.LessonNumber}>{videoCount} {translate('pokerSchoolStatic.video')} | {quizCount} {translate('pokerSchoolStatic.quizzes')}</Text>
          <Icon name={'more-arrow'} size={12} color={colors.palette.black41} />
        </View>
      </View>
    </TouchableOpacity>
  )
}
