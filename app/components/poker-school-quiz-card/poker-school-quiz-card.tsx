import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { images } from '@utils'

import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { PokerSchoolQuizCardProps } from './poker-school-quiz-card.props'
import { styles } from './poker-school-quiz-card.style'

export const PokerSchoolQuizCard: React.FunctionComponent<PokerSchoolQuizCardProps> = memo((props: PokerSchoolQuizCardProps) => {
  const { title, question, quizStatus, onPress, containerStyle } = props

  return (
    <CustomTouchableOpacity onPress={onPress} >
      <View style={[styles.Container, containerStyle]}>
        <View style={styles.InnerContainer}>
          <View style={styles.ImageContainer}><CustomImage source={images['image_quiz_placeholder']} style={styles.Image} resizeMode={'cover'}/></View>
          <View style={styles.DetailContainer}>
            <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</Text>
            <Text style={styles.QuestionCount}>{question} Questions</Text>
            <Text style={styles.Status}>{quizStatus} → </Text>
          </View>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
})
