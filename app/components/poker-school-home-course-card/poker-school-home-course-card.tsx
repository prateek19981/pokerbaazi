import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { colors, Icon } from '@theme'

import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { PokerSchoolHomeCourseCardProps } from './poker-school-home-course-card.props'
import { styles } from './poker-school-home-course-card.style'

export const PokerSchoolHomeCourseCard: React.FunctionComponent<PokerSchoolHomeCourseCardProps> = memo((props: PokerSchoolHomeCourseCardProps) => {
  const {
    title,
    proficiency,
    videoCount,
    quizCount,
    onPress,
    thumbnailSource,
  } = props

  const quizCountText = <Text style={styles.QuizCount}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</Text>

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress} hitSlop={{ top: 30, bottom: 30, left: 30, right: 30 }}>
      <View style={styles.InnerContainer}>
        <View style={styles.ProficiencyContainer}>
          <Text style={styles.ProficiencyTag}>{proficiency}</Text>
        </View>
        <Text numberOfLines={2} style={styles.Title}>{title}</Text>
        <View style={styles.QuizCountContainer}>
          <Icon name='contents'
            size={12}
            color={colors.palette.grey41}
          />
          <Text style={styles.QuizCount}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount !== 0 && quizCountText}</Text>
        </View>
        <View style={styles.ImageContainer}>
          <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} resizeMode={'cover'} />
          <Icon name='play'
            size={18}
            color={colors.palette.white}
            style={styles.PlayIcon}
          />
        </View>
      </View>
      <View style={styles.BottomLineOne} />
      <View style={styles.BottomLineTwo} />
    </CustomTouchableOpacity>
  )
})
