import React, { useEffect, useRef, useState } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { Button, LoadProgress, ScreenHeader } from '@components'
import { CustomSvg, ScrollView, Device, isEmpty } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { AnswerType, StatusType } from '@constants'

import { BottomListModal, BottomTile, PromotionalCard } from '../../poker-school/components'

import { styles } from './poker-school-scores.styles'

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
  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [isNextLoading, setIsNextLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const quizIdRef = useRef({ quizId: props.route?.params.quizId }).current

  const goBackRoute = props.route?.params.goBackRoute

  const { scoreDetails, questionnaireData, totalQuestions, activeList, nextItem, userResponses } = store.PokerSchoolStore.Quiz
  const { homeBanners } = store.PokerSchoolStore.Home

  const fetchData = async (quizId) => {
    await store.PokerSchoolStore.Quiz.fetchQuestionnaire(screenId, quizId)
    await store.PokerSchoolStore.Quiz.getScoreDetails(screenId, quizId)
    store.PokerSchoolStore.Quiz.getNextItemFromActiveList(quizId)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchData(quizIdRef.quizId)
      setIsLoading(false)
    })()
    return () => {
      store.PokerSchoolStore.Quiz.resetScoreDetails()
    }
  }, [])

  const getUserAnswers = () => {
    const scores = questionnaireData.map((item, index) => <View
      key={item.questionId}
      style={[styles.ScoreCard,
        { backgroundColor: item.answer === AnswerType.CORRECT ? colors.palette.green6F : item.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.white },
        { borderColor: item.answer === AnswerType.CORRECT ? colors.palette.green6F : item.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 },
      ]}
    >
      <Text style={[styles.QuestionScore, { color: item.answer === AnswerType.SKIPPED ? colors.palette.grey454 : colors.palette.white }]}>{index + 1}</Text>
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
    if (currentQuizId === quizIdRef.quizId && (userResponses[currentQuizId]?.status === 'completed')) return
    quizIdRef.quizId = currentQuizId
    if (userResponses[currentQuizId]?.status === 'completed') {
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
        <Text style={styles.ScoreValue}>{scoreDetails.CORRECT}</Text>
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
        {Object.keys(scoreDetails).map(item => <View style={styles.ScoreDetails} key={item}>
          <View style={[styles.Bullet, { backgroundColor: item === AnswerType.CORRECT ? colors.palette.green6F : item === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 }]} />
          <Text style={styles.ScoreDetailText}>{item}</Text>
          <Text style={styles.ScoreDetailsValue}>{scoreDetails[item]}</Text>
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
          disabled={!userResponses[quizIdRef.quizId]?.status || (userResponses[quizIdRef.quizId]?.status !== 'completed')}
        />
      </View>
      {homeBanners.length ? <View style={styles.PromotionalCardContainer}>
        <PromotionalCard data={homeBanners} onPress={() => null} />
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
