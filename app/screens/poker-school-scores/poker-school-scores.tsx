import React, { useEffect, useRef, useState } from 'react'
import { View, Text, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { Button, LoadProgress, ScreenHeader } from '@components'
import { CustomSvg, ScrollView, Device, isEmpty } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { AnswerType, StatusType } from '@constants'

import { BottomListModal, BottomTile, PromotionalCard } from '../../poker-school/components'

import { styles } from './poker-school-scores.styles'
import { useIsFocused } from '@react-navigation/native'

interface PokerSchoolScoresProps {
  route: {
    params: {
      quizId: string,
      totalQuestions: number
      goBackRoute: string
    }
  }
}

const screenId = 'PokerSchoolScores'
export const PokerSchoolScores: React.FunctionComponent<PokerSchoolScoresProps> = observer((props) => {

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [isNextLoading, setIsNextLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const quizIdRef = useRef({ quizId: props.route?.params.quizId }).current

  const goBackRoute = props.route?.params.goBackRoute

  const { questionnaireScore, questionnaireData, totalQuestions, activeList, nextItem, userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { homeScreenBanners } = store.PokerSchoolStore.Home

  const fetchData = async (quizId) => {
    if (userQuizzesResponses[quizId] && userQuizzesResponses[quizId].status === 'completed') {
      await store.PokerSchoolStore.Quiz.fetchQuestionnaire(screenId, quizId)
      await store.PokerSchoolStore.Quiz.getQuestionnaireScore(screenId, quizId)
      store.PokerSchoolStore.Quiz.getNextItemFromActiveList(quizId)
    }
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchData(quizIdRef.quizId)
      setIsLoading(false)
    })()
    return () => {
      store.PokerSchoolStore.Quiz.resetQuestionnaireScore()
    }
  }, [isFocused])

  const getUserAnswers = () => {
    const scores = questionnaireData.map((question, index) => <View
      key={question.questionId}
      style={[styles.ScoreCard,
        { backgroundColor: question.answer === AnswerType.CORRECT ? colors.palette.green6F : question.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.white },
        { borderColor: question.answer === AnswerType.CORRECT ? colors.palette.green6F : question.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 },
      ]}
    >
      <Text style={[styles.QuestionScore, { color: question.answer === AnswerType.SKIPPED ? colors.palette.grey454 : colors.palette.white }]}>{index + 1}</Text>
    </View>)
    if (scores.length > 5) {
      return [scores.slice(0, 5), scores.slice(5, 10)]
    } else {
      return [scores]
    }
  }

  const onHideModalHandler = () => {
    setIsVisible(false)
  }

  const onShowModalHandler = () => {
    setIsVisible(true)
  }

  const fetchNextButtonData = async (quizId) => {
    setIsNextLoading(true)
    await fetchData(quizId)
    setIsNextLoading(false)
  }

  const nextButtonHandler = async (currentQuizId) => {
    if (currentQuizId === quizIdRef.quizId && (userQuizzesResponses[currentQuizId]?.status === 'completed')) return
    quizIdRef.quizId = currentQuizId
    if (userQuizzesResponses[currentQuizId]?.status === 'completed') {
      await fetchNextButtonData(currentQuizId)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId: currentQuizId })
    }
  }

  const viewSolutionsHandler = () => {
    navigation.navigate('PokerSchoolQuestionnaire',
      {
        quizId: quizIdRef.quizId,
        isShowSolution: true,
        quizStatus: StatusType.COMPLETED,
        goBackRoute,
      })
  }

  const appBannerHandler = () => {
    Alert.alert('To be discussed')
  }

  return <View style={styles.Container}>
    {isLoading ? <LoadProgress visible={true} /> : <>{isNextLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View> : null}<CustomSvg.Svg height='180'
      width='100%'
      style={styles.BackgroundImage}>
      <CustomSvg.Ellipse cx='50%' cy={Device.insetTop ? 70 : 40} rx='70%' ry='110' fill={colors.palette.blue04} />
    </CustomSvg.Svg>
    <ScreenHeader showBackButton={false} />
    <View style={styles.ScoreContainer}>
      <Text style={styles.ScoreText}>Score</Text>
      <View style={styles.ScoreValueContainer}>
        <Text style={styles.ScoreValue}>{questionnaireScore.CORRECT}</Text>
      </View>
      <Text style={styles.OutOfText}>Out of {totalQuestions}</Text>
    </View>
    <View style={styles.Divider} />
    <ScrollView>
      <Text style={styles.QuestionAnalysisText}>QUESTION ANALYSIS</Text>
      <View style={styles.ScoreCardContainer}>
        {getUserAnswers().map((item, index) => <View key={index} style={styles.ScoreCards}>{item}</View>)}
      </View>
      <View style={styles.ScoreDetailsContainer}>
        {Object.keys(questionnaireScore).map(score => <View style={styles.ScoreDetails} key={score}>
          <View style={[styles.Bullet, { backgroundColor: score === AnswerType.CORRECT ? colors.palette.green6F : score === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 }]} />
          <Text style={styles.ScoreDetailText}>{score}</Text>
          <Text style={styles.ScoreDetailsValue}>{questionnaireScore[score]}</Text>
        </View>)}
      </View>
      <View style={[styles.Buttons, { justifyContent: !isEmpty(nextItem) ? 'space-between' : 'center' }]}>
        {!isEmpty(nextItem) ? <Button
          title={'NEXT'}
          type='solid'
          buttonStyle={styles.NextButton}
          titleStyle={styles.NextButtonText}
          onPress={() => nextButtonHandler(nextItem.quizId)}
        /> : null}
        <Button
          title={'View Solutions'}
          type='solid'
          buttonStyle={styles.ViewSolutionsButton}
          titleStyle={styles.ViewSolutionsButtonText}
          onPress={viewSolutionsHandler}
          disabled={!userQuizzesResponses[quizIdRef.quizId]?.status || (userQuizzesResponses[quizIdRef.quizId]?.status !== 'completed')}
        />
      </View>
      {homeScreenBanners.length ? <View style={styles.PromotionalCardContainer}>
        <PromotionalCard data={homeScreenBanners} onPress={appBannerHandler} />
      </View> : null}
    </ScrollView>
    <BottomListModal
      list={activeList}
      visible={isVisible}
      onHideModal={onHideModalHandler}
      nextScreen={nextButtonHandler}
    />
    <BottomTile
      item={nextItem}
      onPress={onShowModalHandler}
    />
    </>}
  </View>
})
