import React from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolCourseCardProps } from './poker-school-course-card.props'
import { styles } from './poker-school-course-card.style'

export const PokerSchoolCourseCard: React.FunctionComponent<PokerSchoolCourseCardProps> = props => {
  const { onPress, source, courseTitle, videoCount, quizCount } = props

  const quizCountText = <CustomText style={styles.LessonNumber}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</CustomText>

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: source }} style={styles.Thumbnail} contentFit={'contain'}/>
        <Icon name='play' size={18} color={colors.palette.white} style={styles.PlayIcon} />
      </View>
      <View style={styles.DetailContainer}>
        <CustomText numberOfLines={2} style={styles.LessonTitle}>{courseTitle}</CustomText>
        <View style={styles.ArrowContainer}>
          <CustomText style={styles.LessonNumber}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount !== 0 && quizCountText} </CustomText>
          <Icon name={'more-arrow'} size={12} color={colors.palette.black41} />
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
