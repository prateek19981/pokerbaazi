import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { ProgressBar } from '../progress-bar'

import { PokerSchoolCourseProgressCardProps } from './poker-school-course-progress-card.props'
import { styles } from './poker-school-course-progress-card.style'

export const PokerSchoolCourseProgressCard: React.FunctionComponent<PokerSchoolCourseProgressCardProps> = props => {
  const { onPress, source, courseTitle, videoCount, quizCount, courseProgress } = props

  const quizCountText = <CustomText style={styles.LessonNumber}>| {quizCount} {quizCount > 1 ? 'Quizzes' : 'Quiz'}</CustomText>

  return (
    <CustomTouchableOpacity style={styles.Container} onPress={onPress}>
      <View style={styles.ImageContainer}>
        <CustomImage source={{ uri: source }} style={styles.Thumbnail} resizeMode={'contain'}/>
      </View>
      <View style={styles.DetailContainer}>
        <View>
          <CustomText numberOfLines={2} style={styles.LessonTitle}>{courseTitle}</CustomText>
          <CustomText style={styles.LessonNumber}>{videoCount} {videoCount > 1 ? 'Videos' : 'Video'} {quizCount ? quizCountText : null} </CustomText>
        </View>
        <View>
          <ProgressBar progress={courseProgress} width={217} style={styles.ContainerProgress} progressStyle={styles.Progress}/>
          <CustomText style={styles.UpdateStatusProgress}>{courseProgress}% complete</CustomText>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
