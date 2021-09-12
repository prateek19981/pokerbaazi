import React from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { GenericErrorLottie, PokerSchoolQuizCard } from '@components'
import { translate } from '@translate'
import { images } from '@utils'

import { styles } from './poker-school-quiz-list.style'

export interface PokerSchoolQuizProps {
  title?: string
}

export const PokerSchoolQuizList: React.FunctionComponent<PokerSchoolQuizProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { quizzes } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses, updateActiveList, getQuizStatus } = rootStore.PokerSchoolStore.Quiz

  const quizNavigationHandler = (quizId, list) => {
    updateActiveList(list)
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolChapter', quizId, quizType: 'chapter' })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId, quizType: 'chapter' })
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
                  quizStatus={getQuizStatus(item.id)}
                  onPress={() => quizNavigationHandler(item.id, quizzes)}
                  question={item.questionCount}
                  tileStyle={styles.tile}
                />
              )
            })
            }</View>
          : <View style={styles.EmptyStateMessage}>{listEmptyComponent()}</View>}
      </ScrollView>
    </View>

  )
},
)
