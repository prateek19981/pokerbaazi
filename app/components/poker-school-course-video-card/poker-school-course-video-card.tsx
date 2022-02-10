import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { colors, Icon } from '@theme'
import { CircularProgress } from '../animated-circular-progress'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { PokerSchoolCourseVideoCardProps } from './poker-school-course-video-card.props'
import { styles } from './poker-school-course-video-card.style'

export const PokerSchoolCourseVideoCard: React.FunctionComponent<PokerSchoolCourseVideoCardProps> = memo((props: PokerSchoolCourseVideoCardProps) => {
  const { lessonTitle, onPress, containerStyle, lessonNumber, duration, videoProgress, videoStatus } = props

  const renderTickIcon = () => videoStatus ? colors.palette.blue06 : colors.palette.transparent

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.InnerContainer}>
          <View style={styles.ProgressContainer}>
            <CircularProgress
              size={24}
              width={2}
              fill={videoProgress}
              rotation={0}
              style={styles.AnimatedProgress}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.greyD3}
              renderCap={() => <View style={styles.Tick}><Icon name={'tick'} color={renderTickIcon()} size={18}/></View>}
            />
          </View>
          <View style={styles.CourseDetailContainer}>
            <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.CourseTitle}>{lessonTitle}</Text>
            <View style={styles.CourseDetailInnerContainer}>
              <Icon name={'play-circle'} size={14} color={colors.palette.grey999}/>
              <Text style={styles.LessonNumberLabel}>Lesson {lessonNumber}</Text>
              <Text style={styles.LessonTimeSeparationDot}>.</Text>
              <Text style={styles.VideoDurationLabel}>{duration}</Text>
            </View>
          </View>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
})
