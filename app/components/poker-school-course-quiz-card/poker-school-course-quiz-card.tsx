import React, { memo, useEffect, useRef } from 'react'
import { Easing, Text, TouchableOpacity, View } from 'react-native'

import { CustomImage } from '../custom-image'
import { images } from '@utils'

import { PokerSchoolCourseQuizCardProps } from './poker-school-course-quiz-card.props'
import { styles } from './poker-school-course-quiz-card.style'
import { colors } from '@theme'
import { CircularProgress } from '../animated-circular-progress'

export const PokerSchoolCourseQuizCard: React.FunctionComponent<PokerSchoolCourseQuizCardProps> = memo((props: PokerSchoolCourseQuizCardProps) => {
  const { title, question, onPress, containerStyle } = props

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
            <View style={styles.CourseDetailInnerContainer}>
              <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.CourseTitle}>{title}</Text>
              <Text style={styles.CourseQuestionCountLabel}>{question} Questions</Text>
            </View>
            <View style={styles.CourseImageContainer}>
              <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} resizeMode={'cover'} />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
})
