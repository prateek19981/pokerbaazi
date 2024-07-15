import React, { memo } from 'react'
import { View } from 'react-native'

import { images } from '@utils'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { PokerSchoolQuizCardProps } from './poker-school-quiz-card.props'
import { styles } from './poker-school-quiz-card.style'

export const PokerSchoolQuizCard: React.FunctionComponent<PokerSchoolQuizCardProps> = memo((props: PokerSchoolQuizCardProps) => {
  const { title, question, quizStatus, onPress, containerStyle } = props

  return (
    <CustomTouchableOpacity onPress={onPress} >
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.InnerContainer}>
          <View style={styles.ImageContainer}><CustomImage source={images['image_quiz_placeholder']} style={styles.Image} contentFit={'cover'}/></View>
          <View style={styles.DetailContainer}>
            <CustomText numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</CustomText>
            <CustomText style={styles.QuestionCount}>{question} Questions</CustomText>
            <CustomText style={styles.Status}>{quizStatus} → </CustomText>
          </View>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
})
