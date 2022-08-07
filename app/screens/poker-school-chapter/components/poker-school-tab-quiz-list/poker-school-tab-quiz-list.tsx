import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { GenericErrorLottie, PokerSchoolQuizCard } from '@components'
import { translate } from '@translate'
import { images, trackPokerSchoolEvent, ScrollView, TRACK_EVENTS } from '@utils'

import { styles } from './poker-school-tab-quiz-list.style'
import { SchoolQuizVideoFinalStatus } from '@constants'

export interface PokerSchoolTabQuizListProps {}

export const PokerSchoolTabQuizList: React.FunctionComponent<PokerSchoolTabQuizListProps> = observer(() => {

  const navigation = useNavigation()
  const rootStore = useStores()

  const { quizzes } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz

  const quizNavigationHandler = (quizId) => {
    trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, rootStore.AuthStore, { quiz_id: quizId, quiz_source: 'PokerSchoolChapter' })
    const routeParams = { goBackRoute: 'PokerSchoolChapter', quizId }
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      <ScrollView alwaysBounceVertical={true}>
        {quizzes?.length
          ? <View>
            {quizzes.map((item) => {
              return (
                <PokerSchoolQuizCard
                  key={item.id}
                  title={item.quizTitle}
                  quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(item.id)}
                  onPress={() => quizNavigationHandler(item.id)}
                  question={item.questionCount}
                  containerStyle={styles.QuizTile}
                />
              )
            })
            }</View>
          : <View style={styles.EmptyStateMessage}>{listEmptyComponent()}</View>}
      </ScrollView>
    </View>

  )
})
