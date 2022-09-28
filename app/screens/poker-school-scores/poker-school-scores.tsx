import React, { useEffect, useRef, useState } from 'react'
import { View, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import {
  Button,
  LoadProgress,
  ScreenHeader,
  PokerSchoolBottomListModal,
  PokerSchoolBottomTile,
  CustomSafeAreaView,
  CustomText,
  // PokerSchoolBadgeEarnedModal,
  // PokerSchoolEarnedBadgeCard,
} from '@components'
import {
  CustomSvg,
  ScrollView,
  Device,
  TRACK_EVENTS,
  trackPokerSchoolEvent,
} from '@utils'
import { colors, Icon } from '@theme'
import { AnswerType, SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-school-scores.styles'
import { useIsFocused } from '@react-navigation/native'

interface PokerSchoolScoresProps {
  route: {
    params: {
      quizId: string,
      goBackRoute: string
    }
  }
}

const screenId = 'PokerSchoolScores'
export const PokerSchoolScores: React.FunctionComponent<PokerSchoolScoresProps> = observer((props) => {

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()

  const goBackRoute = props.route.params?.goBackRoute
  const currentItemId = props.route.params?.quizId
  const currentItemIdRef = useRef({ currentItem: currentItemId }).current

  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const { activeList, nextItem, quizType, courseDetails, currentCourseId } = store.PokerSchoolStore.Courses
  const { questionnaireScore, questionnaireData, totalQuestions, userQuizzesResponses, } = store.PokerSchoolStore.Quiz
  const { badgeAchieved, userBadgeModalData } = store.PokerSchoolStore.Badge

  const [isLoading, setIsLoading] = useState(true)
  const [isNextLoading, setIsNextLoading] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [modalVisible, setModalVisible] = useState(badgeAchieved.length > 0)

  const fetchData = async (quizId) => {
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      await store.PokerSchoolStore.Quiz.fetchQuestionnaire(screenId, quizId, quizType)
      await store.PokerSchoolStore.Quiz.getQuestionnaireScore(screenId, quizId)
      // await store.PokerSchoolStore.Badge.fetchEarnedBadge()
    }
    store.PokerSchoolStore.Courses.getNextItemFromActiveList(quizId)
  }

  useEffect(() => {
    if (isFocused) {
      store.PokerSchoolStore.Courses.getNextItemFromActiveList(currentItemIdRef.currentItem)
    }
  }, [isFocused])

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      currentItemIdRef.currentItem = currentItemId
      await fetchData(currentItemIdRef.currentItem)
      setIsLoading(false)
    })()
    return () => {
      store.PokerSchoolStore.Quiz.resetQuestionnaireScore()
    }
  }, [props.route?.params])

  // { /* uncomment  next line for badge module */ }
  // useEffect(() => {
  //   return () => {
  //     store.PokerSchoolStore.Badge.resetBadgeAchieved()
  //   }
  // }, [])

  const getUserAnswers = () => {
    const scores = questionnaireData.map((question, index) => <View
      key={question.questionId}
      style={[styles.ScoreCard,
        { backgroundColor: question.answer === AnswerType.CORRECT ? colors.palette.green6F : question.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.white },
        { borderColor: question.answer === AnswerType.CORRECT ? colors.palette.green6F : question.answer === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 },
      ]}
    >
      <CustomText style={[styles.QuestionScore, { color: question.answer === AnswerType.SKIPPED ? colors.palette.grey454 : colors.palette.white }]}>{index + 1}</CustomText>
    </View>)
    if (scores.length > 5) {
      return [scores.slice(0, 5), scores.slice(5, 10)]
    } else {
      return [scores]
    }
  }

  useEffect(() => {
    return () => {
      setIsVisible(false)
    }
  }, [])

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

  const listItemHandler = async (currentItemId, itemType) => {
    if (itemType === SchoolItemType.VIDEO) {
      navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute, id: currentItemId })
      return
    }
    if (currentItemIdRef.currentItem === currentItemId) return
    if (userQuizzesResponses[currentItemId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      currentItemIdRef.currentItem = currentItemId
      await fetchNextButtonData(currentItemId)
    }
    if (userQuizzesResponses[currentItemId]?.status !== SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute, quizId: currentItemId })
    }
  }

  const nextButtonHandler = async (currentItemId, itemType) => {
    if (itemType === SchoolItemType.VIDEO) {
      navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute, id: currentItemId })
      return
    }
    if (currentItemIdRef.currentItem === currentItemId) {
      navigation.navigate(goBackRoute)
      return
    }
    if (userQuizzesResponses[currentItemId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      currentItemIdRef.currentItem = currentItemId
      await fetchNextButtonData(currentItemId)
    }
    if (userQuizzesResponses[currentItemId]?.status !== SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute, quizId: currentItemId })
    }
  }

  const viewSolutionsHandler = () => {
    navigation.navigate('PokerSchoolQuestionnaire',
      {
        quizId: currentItemIdRef.currentItem,
        enabledSolution: true,
        goBackRoute
      })
    trackPokerSchoolEvent(TRACK_EVENTS.VIEW_SOLUTION_CLICKED, store.AuthStore, { quiz_position: currentItemIdRef.currentItem, quiz_source: goBackRoute })
  }

  const appBannerHandler = () => {
    Alert.alert('To be discussed')
  }

  // useEffect(() => {
  //   store.PokerSchoolStore.Badge.getEarnedBadge()
  // }, [])

  const onShowLearningModal = (item) => {
    store.PokerSchoolStore.Badge.getBadgeModalData(item, 'View Badge')
    setModalVisible(true)
  }

  const onHideLearningModal = () => {
    store.PokerSchoolStore.Badge.resetBadgeAchieved()
    setModalVisible(false)
  }

  return <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
    {
      isLoading
        ? <LoadProgress visible={true} />
        : <>
          {
          isNextLoading
            ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
            : null
          }
      <CustomSvg.Svg height='180' width='100%' style={styles.BackgroundImage}>
      <CustomSvg.Ellipse cx='50%' cy={Device.insetTop ? 70 : 30} rx='70%' ry='110' fill={colors.palette.blue04} />
      </CustomSvg.Svg>
    <ScreenHeader showBackButton={false} containerStyle={styles.ScreenHeader} barStyle={'light-content'}/>
    <View style={styles.ScoreContainer}>
      <Icon name={'header-cross'}
        style={styles.CrossIcon}
        size={25}
        color={colors.palette.white}
        onPress={() => navigation.navigate(goBackRoute)}
      />
      <CustomText style={styles.ScoreText}>{translate(`pokerSchoolStatic.score`)}</CustomText>
      <View style={styles.ScoreValueContainer}>
        <CustomText style={styles.ScoreValue}>{questionnaireScore.CORRECT}</CustomText>
      </View>
      <CustomText style={styles.OutOfText}>{translate(`pokerSchoolStatic.outOfTotalQuestions`).replace('__TotalQuestion__', totalQuestions)}</CustomText>
    </View>
    <View style={styles.Divider} />
    <ScrollView>
      <CustomText style={styles.QuestionAnalysisText}>{translate(`pokerSchoolStatic.questionAnalysis`)}</CustomText>
      <View style={styles.ScoreCardContainer}>
        {getUserAnswers().map((item, index) => <View key={index} style={styles.ScoreCards}>{item}</View>)}
      </View>
      <View style={styles.ScoreDetailsContainer}>
        {Object.keys(questionnaireScore).map(score => <View style={styles.ScoreDetails} key={score}>
          <View style={[styles.Bullet, { backgroundColor: score === AnswerType.CORRECT ? colors.palette.green6F : score === AnswerType.WRONG ? colors.palette.redEB5 : colors.palette.grey454 }]} />
          <CustomText style={styles.ScoreDetailText}>{score}</CustomText>
          <CustomText style={styles.ScoreDetailsValue}>{questionnaireScore[score]}</CustomText>
        </View>)}
      </View>
      {/* uncomment next line for badge module */}
      {/* {currentCourseId?.length ? <PokerSchoolEarnedBadgeCard onShowLearningModal={onShowLearningModal}/> : null} */}
      <View style={styles.Buttons}>
        <Button
          title={translate(`pokerSchoolStatic.next`)}
          type='solid'
          buttonStyle={styles.NextButton}
          titleStyle={styles.NextButtonText}
          onPress={() => nextButtonHandler(nextItem.id, nextItem.type)}
        />
        <Button
          title={translate(`pokerSchoolStatic.viewSolutions`)}
          type='solid'
          buttonStyle={styles.ViewSolutionsButton}
          titleStyle={styles.ViewSolutionsButtonText}
          onPress={viewSolutionsHandler}
          disabled={userQuizzesResponses[currentItemIdRef.currentItem]?.status !== SchoolQuizVideoFinalStatus.COMPLETED}
        />
      </View>
      {/* {homeScreenBanners.length ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={appBannerHandler} /> : null} */}
    </ScrollView>
    <PokerSchoolBottomListModal
      style={styles.modalHeight}
      list={activeList}
      visible={isVisible}
      onHideModal={onHideModalHandler}
      nextScreen={listItemHandler}
      courseName={courseDetails.name}
      currentSelectedCard={currentItemIdRef.currentItem}
    />
    <PokerSchoolBottomTile
      item={nextItem}
      onPress={onShowModalHandler}
    />
      {/* uncomment next line for badge module */}
      {/* {currentCourseId?.length && !isEmpty(userBadgeModalData) ? <PokerSchoolBadgeEarnedModal data={userBadgeModalData} isVisible={modalVisible} onHideModal={onHideLearningModal}/> : null} */}
    </>
    }
  </CustomSafeAreaView>
})
