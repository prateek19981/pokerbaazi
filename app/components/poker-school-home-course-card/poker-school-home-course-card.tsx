import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { colors, Icon } from '@theme'
import { PokerSchoolHomeCourseCardProps } from './poker-school-home-course-card.props'
import { styles } from './poker-school-home-course-card.style'
import { CustomImage } from '../custom-image'

export const PokerSchoolHomeCourseCard: React.FunctionComponent<PokerSchoolHomeCourseCardProps> = memo((props: PokerSchoolHomeCourseCardProps) => {
  const {
    title,
    proficiency,
    videoCount,
    quizCount,
    language,
    onPress,
    thumbnailSource,
  } = props

  const quizCountText = <Text style={styles.QuizCount}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</Text>

  return (
    <TouchableOpacity style={styles.Container} onPress={onPress} activeOpacity={0.6}>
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
        <View style={styles.LanguageContainer}>
          <Icon name='languages'
            size={12}
            color={colors.palette.grey41}
          />
          <Text style={styles.QuizCount}>{language}</Text>
        </View>
        <View style={styles.ImageContainer}>
          <CustomImage source={{ uri: thumbnailSource }} style={styles.Thumbnail} resizeMode={'cover'}/>
          <Icon name='play'
            size={18}
            color={colors.palette.white}
            style={styles.PlayIcon}
          />
        </View>
      </View>
      <View style={styles.BottomLineOne} />
      <View style={styles.BottomLineTwo} />
    </TouchableOpacity>
  )
})
