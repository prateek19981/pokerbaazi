import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomSafeAreaView, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { Device, images, ScrollView } from '@utils'

import { Question } from '../../poker-school/components'
import { styles } from './poker-school-questionnaire.styles'

interface QuestionnaireProps {
  route: {
    params: {
      isShowSolution: any
      quizId: string
      quizStatus: string
      goBackRoute: string
    }
  }
}

const screenId = 'PokerSchoolQuestionnaire'
export const PokerSchoolQuestionnaire: React.FunctionComponent<QuestionnaireProps> = observer((props) => {

  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const isShowSolution = props.route.params?.isShowSolution
  const quizId = props.route.params?.quizId
  const quizStatus = props.route.params?.quizStatus
  const goBackRoute = props.route.params?.goBackRoute

  const [isLoading, setIsLoading] = useState(true)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const { questionnaire, totalQuestions, userResponses, isQuizSubmitted } = store.PokerSchoolStore.Quiz

  const fetchData = async () => {
    setIsLoading(true)
    await store.PokerSchoolStore.Quiz.fetchQuestionnaire(screenId, quizId)
    setIsLoading(false)
  }

  useEffect(() => {
    (async () => {
      await fetchData()
    })()
  }, [])

  useEffect(() => {
    if (isShowSolution) return
    if (isFocused) {
      if (quizId in userResponses) {
        if (totalQuestions === Object.keys(userResponses[quizId].userAnswers).length) {
          setCurrentQuestionIndex(totalQuestions - 1)
        } else {
          setCurrentQuestionIndex(Object.keys(userResponses[quizId].userAnswers).length)
        }
      }
    }
  }, [questionnaire])

  const prevQuestionHandler = () => {
    if (currentQuestionIndex === 0) {
      goBackRoute ? navigation.popToTop() : navigation.goBack()
    } else {
      setCurrentQuestionIndex(prevIndex => prevIndex - 1)
    }
  }

  const nextQuestionHandler = async () => {
    if (totalQuestions === currentQuestionIndex + 1) {
      if (isShowSolution && goBackRoute === 'PokerSchoolScores') {
        navigation.navigate('PokerSchoolScores', { goBackRoute, quizId })
      } else if (isShowSolution) {
        navigation.goBack()
      } else {
        const payload = {
          'componentId': quizId,
          'componentType': 'quiz',
          'progressData': {
            'status': 'completed'
          },
          'userAnswers': userResponses[quizId].userAnswers
        }
        await store.PokerSchoolStore.Quiz.postUserSchoolData(screenId, payload)
        navigation.navigate('PokerSchoolScores', { goBackRoute, quizId })
      }
      if (totalQuestions === currentQuestionIndex + 1) {
        setCurrentQuestionIndex(0)
      }
    } else {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1)
    }
  }

  const saveQuestionResponseHandler = (answers: object) => {
    store.PokerSchoolStore.Quiz.setUserResponses(answers)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolApi.noQuestionnaireAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
      actionText={'Try again'}
      onPress={fetchData}
    />
  )

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader showBackButton = {false} containerStyle={styles.ScreenHeader} backButtonColor={colors.palette.black} barStyle={'dark-content'}/>
      {
        isQuizSubmitted
          ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true} /></View>
          : null
      }
      <ScrollView contentContainerStyle={styles.ContentContainer}>
        {
          isLoading
            ? <LoadProgress visible={true}/>
            : totalQuestions
              ? <Question
                currentQuestion={questionnaire[currentQuestionIndex]}
                questionNumber={currentQuestionIndex + 1}
                totalQuestions={totalQuestions}
                nextQuestion={nextQuestionHandler}
                prevQuestion={prevQuestionHandler}
                saveQuestionResponse={saveQuestionResponseHandler}
                isMultiSelect = {Object.keys(questionnaire[currentQuestionIndex].correctOptions).length > 1}
                userRecordedAnswers={userResponses[quizId] ? userResponses[quizId].userAnswers : {} }
                isShowSolution={isShowSolution}
                quizStatus={quizStatus}
              />
              : <View style={styles.EmptyStateMessage}>
                <Icon
                  name={'poker-school-arrow-icon'}
                  size={22}
                  color={colors.palette.grey65}
                  style={styles.BackButton}
                  onPress={() => navigation.goBack()}/>
                {listEmptyComponent()}
              </View>
        }
      </ScrollView>
    </CustomSafeAreaView>
  )
})
