import React, { memo } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { PokerSchoolHomeCourseCardProps } from './poker-school-home-course-card.props'
import { styles } from './poker-school-home-course-card.style'

export const PokerSchoolHomeCourseCard: React.FunctionComponent<PokerSchoolHomeCourseCardProps> = memo((props: PokerSchoolHomeCourseCardProps) => {
  const { title, proficiency, videoCount, quizCount, onPress, thumbnailSource } = props

  const quizCountText = <CustomText style={styles.QuizCount}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</CustomText>

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress} hitSlop={{ top: 30, bottom: 30, left: 30, right: 30 }}>
      <View style={styles.InnerContainer}>
        <View style={styles.ProficiencyContainer}>
          <CustomText style={styles.ProficiencyTag}>{proficiency}</CustomText>
        </View>
        <CustomText numberOfLines={2} style={styles.Title}>{title}</CustomText>
        <View style={styles.QuizCountContainer}>
          <Icon name={'contents'} size={12} color={colors.palette.grey41} />
          <CustomText style={styles.QuizCount}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount !== 0 && quizCountText}</CustomText>
        </View>
        <View style={styles.ImageContainer}>
          <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} contentFit={'cover'} />
          <Icon name={'play'} size={18} color={colors.palette.white} style={styles.PlayIcon} />
        </View>
      </View>
      <View style={styles.BottomLineOne} />
      <View style={styles.BottomLineTwo} />
    </CustomTouchableOpacity>
  )
})
