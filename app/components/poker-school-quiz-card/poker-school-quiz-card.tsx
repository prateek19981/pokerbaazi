import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { CustomImage } from '../custom-image'
import { images } from '@utils'

import { PokerSchoolQuizCardProps } from './poker-school-quiz-card.props'
import { styles } from './poker-school-quiz-card.style'

export const PokerSchoolQuizCard: React.FunctionComponent<PokerSchoolQuizCardProps> = memo((props: PokerSchoolQuizCardProps) => {
  const { title, question, quizStatus, onPress, containerStyle } = props

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.6}>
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
    </TouchableOpacity>
  )
})
