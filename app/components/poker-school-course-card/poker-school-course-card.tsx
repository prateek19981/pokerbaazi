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

  const quizCountText = <Text style={styles.LessonNumber}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</Text>
  return (
    <TouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'cover'}/>
        <Icon name='play'
          size={18}
          color={colors.palette.white}
          style={styles.PlayIcon}
        />
      </View>
      <View style={styles.DetailContainer}>
        <Text numberOfLines={2} style={styles.LessonTitle}>{courseTitle}</Text>
        <View style={styles.ArrowContainer}>
          <Text style={styles.LessonNumber}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount !== 0 && quizCountText} </Text>
          <Icon name={'more-arrow'} size={12} color={colors.palette.black41} />
        </View>
      </View>
    </TouchableOpacity>
  )
}
