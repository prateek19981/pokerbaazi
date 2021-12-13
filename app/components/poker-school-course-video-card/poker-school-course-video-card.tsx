import React, { memo, useEffect, useRef } from 'react'
import { Easing, Text, TouchableOpacity, View } from 'react-native'

import { PokerSchoolCourseVideoCardProps } from './poker-school-course-video-card.props'
import { styles } from './poker-school-course-video-card.style'
import { colors, Icon } from '@theme'
import { CircularProgress } from '../animated-circular-progress'

export const PokerSchoolCourseVideoCard: React.FunctionComponent<PokerSchoolCourseVideoCardProps> = memo((props: PokerSchoolCourseVideoCardProps) => {
  const { lessonTitle, onPress, containerStyle, lessonNumber, duration, videoStatus, } = props

  const animatedCircularRef = useRef(null)

  useEffect(() => {
    animatedCircularRef.current && animatedCircularRef.current.animate((1 / 3) * 100, 1, Easing.quad)
  }, [])

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.6}>
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.InnerContainer}>
          <View style={styles.ProgressContainer}>
            <CircularProgress
              size={24}
              width={2}
              fill={0}
              rotation={0}
              ref={(ref) => {
                animatedCircularRef.current = ref
              }}
              style={styles.AnimatedProgress}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.greyD3}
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
    </TouchableOpacity>
  )
})
