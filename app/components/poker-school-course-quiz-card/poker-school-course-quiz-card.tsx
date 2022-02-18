import React, { memo, } from 'react'
import { Text, View } from 'react-native'

import { images } from '@utils'
import { colors, Icon } from '@theme'

import { CustomImage } from '../custom-image'
import { StatusType } from '@constants'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CircularProgress } from '../animated-circular-progress'

import { PokerSchoolCourseQuizCardProps } from './poker-school-course-quiz-card.props'
import { styles } from './poker-school-course-quiz-card.style'

export const PokerSchoolCourseQuizCard: React.FunctionComponent<PokerSchoolCourseQuizCardProps> = memo((props: PokerSchoolCourseQuizCardProps) => {
  const { title, question, onPress, containerStyle, quizProgress, quizStatus } = props

  const renderTickIcon = () => quizStatus === StatusType.COMPLETED ? colors.palette.blue06 : colors.palette.transparent

  return (
    <CustomTouchableOpacity onPress={onPress} >
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.InnerContainer}>
          <View style={styles.ProgressContainer}>
            <CircularProgress
              size={24}
              width={2}
              fill={quizProgress}
              rotation={0}
              style={styles.AnimatedProgress}
              tintColor={colors.palette.blue06}
              backgroundColor={colors.palette.greyD3}
              renderCap={() => <View style={styles.Tick}><Icon name={'tick'} color={renderTickIcon()} size={18}/></View>}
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
    </CustomTouchableOpacity>
  )
})
