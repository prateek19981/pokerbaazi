import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { CardView } from '../card-view'
import { CustomImage } from '../custom-image'
import { images } from '@utils'

import { PokerSchoolQuizCardProps } from './poker-school-quiz-card.props'
import { styles } from './poker-school-quiz-card.style'

export const PokerSchoolQuizCard: React.FunctionComponent<PokerSchoolQuizCardProps> = memo((props: PokerSchoolQuizCardProps) => {
  const { title, question, quizStatus, onPress, tileStyle } = props

  return (
    <CardView style={[styles.QuizContainer, tileStyle]} onPress={onPress} isTouchable={true} >
      <View style={styles.InnerContainer}>
        <CustomImage source={images['image_quiz_placeholder']} style={styles.Image} />
        <View style={styles.DetailContainer}>
          <Text numberOfLines={2} lineBreakMode={'tail'} style={styles.Title}>{title}</Text>
          <Text style={styles.QuestionCount}>{question} Questions</Text>
          <Text style={styles.Status}>{quizStatus} → </Text>
        </View>
      </View>
    </CardView>
  )
})
