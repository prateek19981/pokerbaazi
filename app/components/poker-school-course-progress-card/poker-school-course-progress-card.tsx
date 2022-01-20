import React from 'react'
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { PokerSchoolCourseProgressCardProps } from './poker-school-course-progress-card.props'
import { styles } from './poker-school-course-progress-card.style'
import { CustomImage } from '../custom-image'
import { ProgressBar } from '../progress-bar'

export const PokerSchoolCourseProgressCard: React.FunctionComponent<PokerSchoolCourseProgressCardProps> = props => {
  const {
    onPress,
    source,
    courseTitle,
    videoCount,
    quizCount,
    courseProgress
  } = props

  const quizCountText = <Text style={styles.LessonNumber}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</Text>
  return (
    <TouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'contain'}/>
      </View>
      <View style={styles.DetailContainer}>
        <View>
          <Text numberOfLines={2} style={styles.LessonTitle}>{courseTitle}</Text>
          <Text style={styles.LessonNumber}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount ? quizCountText : null} </Text>
        </View>
        <View>
          <ProgressBar progress={courseProgress} width={217} style={styles.ContainerProgress} progressStyle={styles.Progress}/>
          <Text style={styles.UpdateStatusProgress}>{courseProgress}% complete</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}
