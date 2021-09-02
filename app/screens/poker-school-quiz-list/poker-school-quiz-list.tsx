import React from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Quiz } from '../../poker-school/components'
import { styles } from './poker-school-quiz-list.style'
import { useNavigation } from '@react-navigation/native'
import { GenericErrorLottie } from '@components'
import { translate } from '@translate'
import { images } from '@utils'

export interface PokerSchoolQuizProps {
  title?: string
}

export const PokerSchoolQuizList: React.FunctionComponent<PokerSchoolQuizProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { quiz } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses, updateActiveList, getQuizStatus } = rootStore.PokerSchoolStore.Quiz

  const quizNavigationHandler = (quizId, list) => {
    updateActiveList(list)
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolQuiz', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId })
    }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noQuizFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      <ScrollView alwaysBounceVertical={true}>
        {quiz?.length
          ? <View>
            {quiz.map((item) => {
              return (
                <Quiz
                  key={item.id}
                  title={item.quizTitle}
                  quizStatus={getQuizStatus(item.id)}
                  onPress={() => quizNavigationHandler(item.id, quiz)}
                  question={item.questionCount}
                  tileStyle={styles.tile}
                />
              )
            })
            }</View>
          : <View>{listEmptyComponent()}</View>}
      </ScrollView>
    </View>

  )
},
)
