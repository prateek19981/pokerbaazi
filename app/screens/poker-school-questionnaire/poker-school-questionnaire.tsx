import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomSafeAreaView, GenericErrorLottie, LoadProgress, ScreenHeader, PokerSchoolQuestion } from '@components'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import {
  Device,
  images,
  randomNumberGenerator,
  ScrollView,
  TRACK_EVENTS,
  trackPokerSchoolEvent,
} from '@utils'

import { styles } from './poker-school-questionnaire.styles'
import { SchoolItemType, SchoolQuizVideoFinalStatus, StatusType } from '@constants'

interface QuestionnaireProps {
  route: {
    params: {
      quizId: string
      goBackRoute: string
      enabledSolution: boolean
    }
  }
}

const screenId = 'PokerSchoolQuestionnaire'
export const PokerSchoolQuestionnaire: React.FunctionComponent<QuestionnaireProps> = observer((props) => {

  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const quizId = props.route.params?.quizId
  const enabledSolution = props.route.params?.enabledSolution
  const goBackRoute = props.route.params?.goBackRoute
  const [isLoading, setIsLoading] = useState(true)
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const randomNumberRef = useRef(randomNumberGenerator())

  const { questionnaire, totalQuestions, userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { currentCourseId, quizType } = store.PokerSchoolStore.Courses

  const isShowSolution = userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED && enabledSolution
  const quizStatus = userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED && enabledSolution ? StatusType.COMPLETED : null

  const fetchData = async () => {
    setIsLoading(true)
    await store.PokerSchoolStore.Quiz.fetchQuestionnaire(screenId, quizId, quizType)
    setIsLoading(false)
  }

  useEffect(() => {
    if (isFocused) {
      (async () => {
        await fetchData()
        const status = store.PokerSchoolStore.Quiz.getQuizStatus(quizId)
        if (status === StatusType.STARTED) {
          trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_STARTED, store.AuthStore, { quiz_position: quizId, quiz_source: goBackRoute })
        }
      })()
    }

    return () => {
      setCurrentQuestionIndex(0)
    }
  }, [isFocused])

  useEffect(() => {
    if (isShowSolution) return
    if (isFocused) {
      if (quizId in userQuizzesResponses) {
        if (totalQuestions === Object.keys(userQuizzesResponses[quizId].userAnswers).length) {
          setCurrentQuestionIndex(totalQuestions - 1)
        } else {
          setCurrentQuestionIndex(Object.keys(userQuizzesResponses[quizId].userAnswers).length)
        }
      }
    }
  }, [questionnaire])

  const prevQuestionHandler = useCallback(() => {
    if (currentQuestionIndex === 0) {
      navigation.goBack()
    } else {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1)
    }
  }, [currentQuestionIndex])

  const sendQuizProgressRequest = async (userAnswers, currentQuizStatus) => {
    if (userQuizzesResponses[quizId].status === SchoolQuizVideoFinalStatus.COMPLETED) return
    const payload = {
      bulkData: [{
        'componentId': quizId,
        'componentType': SchoolItemType.QUIZ,
        'progressData': {
          'status': currentQuizStatus,
        },
        userAnswers,
      }]
    }
    await store.PokerSchoolStore.Quiz.postUserSchoolQuizProgress(screenId, payload)
  }

  const nextQuestionHandler = useCallback(async () => {
    if (totalQuestions === currentQuestionIndex + 1) {
      if (isShowSolution) {
        navigation.navigate('PokerSchoolScores', { goBackRoute, quizId })
      } else {
        setIsQuizSubmitted(true)
        await sendQuizProgressRequest(userQuizzesResponses[quizId].userAnswers, SchoolQuizVideoFinalStatus.COMPLETED)
        trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_SUBMITTED, store.AuthStore, { quiz_position: quizId, quiz_source: goBackRoute })
        store.PokerSchoolStore.Courses.checkIfCourseCompleted(currentCourseId, goBackRoute)
        // await store.PokerSchoolStore.fetchUserProgress()
        // await store.PokerSchoolStore.Badge.fetchEarnedBadge()
        // await store.PokerSchoolStore.Badge.getEarnedBadge()
        setIsQuizSubmitted(false)
        navigation.navigate('PokerSchoolScores', { goBackRoute, quizId })
      }
    } else {
      sendQuizProgressRequest(userQuizzesResponses[quizId].userAnswers, userQuizzesResponses[quizId].status)
      if (userQuizzesResponses[quizId]?.status !== 'completed') {
        trackPokerSchoolEvent(TRACK_EVENTS.NEXT_CLICKED, store.AuthStore, { next_screen_source: 'Question ' + (currentQuestionIndex + 1), quiz_id: quizId, quiz_source: goBackRoute })
      }
      setCurrentQuestionIndex(prevIndex => prevIndex + 1)
    }
  }, [totalQuestions, currentQuestionIndex, isShowSolution, quizId, userQuizzesResponses])

  const saveQuestionResponseHandler = useCallback((answers) => {
    store.PokerSchoolStore.Quiz.setUserQuizzesResponses(answers)
  }, [])

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolApi.noQuestionnaireAvailable`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
      actionText={translate(`pokerSchoolStatic.tryAgain`)}
      onPress={fetchData}
    />
  )

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader showBackButton={false}
        containerStyle={styles.ScreenHeader}
        backButtonColor={colors.palette.black}
        barStyle={'dark-content'} />
      {
        isQuizSubmitted
          ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
          : null
      }
      <ScrollView contentContainerStyle={styles.ContentContainer}>
        {
          isLoading
            ? <LoadProgress visible={true} />
            : totalQuestions
              ? <PokerSchoolQuestion
              currentQuestion={questionnaire[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={totalQuestions}
              nextQuestion={nextQuestionHandler}
              prevQuestion={prevQuestionHandler}
              saveQuestionResponse={saveQuestionResponseHandler}
              isMultiSelect={Object.keys(questionnaire[currentQuestionIndex].correctOptions).length > 1}
              userRecordedAnswers={userQuizzesResponses[quizId] ? userQuizzesResponses[quizId].userAnswers : {}}
              isShowSolution={isShowSolution}
              quizStatus={quizStatus}
              goBackRoute={goBackRoute}
              quizSubmitting={isQuizSubmitted}
            />
              : <View style={styles.EmptyStateMessage}>
              <Icon
                name={'poker-school-arrow-icon'}
                size={22}
                color={colors.palette.grey65}
                style={styles.BackButton}
                onPress={() => navigation.goBack()} />
              {listEmptyComponent()}
            </View>
        }
      </ScrollView>
    </CustomSafeAreaView>
  )
})
