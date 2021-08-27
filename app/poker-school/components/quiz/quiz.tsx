import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  Text,
  View,
} from 'react-native'
import { QuizProps } from './quiz.props'
import { CardView, CustomImage } from '@components'
import { styles } from './quiz.style'
import { images } from '@utils'

export const Quiz: React.FunctionComponent<QuizProps> = memo((props: QuizProps) => {
  const {
    title,
    question,
    time,
    quizStatus,
    onPress,
    tileStyle
  } = props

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
