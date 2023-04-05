import React, { memo } from 'react'
import { View } from 'react-native'

import { colors } from '@theme'

import { CircularProgress } from '../circular-progress'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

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
              size={12}
              width={2}
              value={videoProgress}
              style={styles.AnimatedProgress}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.greyD3}
              renderCap={() => <View style={styles.Tick}><Icon name={'tick'} color={renderTickIcon()} size={18}/></View>}
            />
          </View>
          <View style={styles.CourseDetailContainer}>
            <CustomText numberOfLines={2} lineBreakMode={'tail'} style={styles.CourseTitle}>{lessonTitle}</CustomText>
            <View style={styles.CourseDetailInnerContainer}>
              <Icon name={'play-circle'} size={14} color={colors.palette.grey999}/>
              <CustomText style={styles.LessonNumberLabel}>Lesson {lessonNumber}</CustomText>
              <CustomText style={styles.LessonTimeSeparationDot}>.</CustomText>
              <CustomText style={styles.VideoDurationLabel}>{duration}</CustomText>
            </View>
          </View>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
})
