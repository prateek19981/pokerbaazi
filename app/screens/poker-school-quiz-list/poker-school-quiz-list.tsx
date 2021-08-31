import React from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Quiz } from '../../poker-school/components'
import { styles } from './poker-school-quiz-list.style'

export interface PokerSchoolQuizProps {
  title?: string
}

export const PokerSchoolQuizList: React.FunctionComponent<PokerSchoolQuizProps> = observer(() => {
  const store = useStores()
  const { quiz } = store.PokerSchoolStore.Courses

  return (
    <View style={styles.Container}>
      <ScrollView alwaysBounceVertical={true}>
        {
          quiz.map((item) => {
            return (
              <Quiz
                key={item.id}
                title={item.quizTitle}
                quizStatus={'start'}
                onPress={() => Alert.alert('Keep Calm')}
                question={item.questionCount}
                tileStyle={{ marginVertical: 6 }}
              />
            )
          })
        }
      </ScrollView>
    </View>

  )
}
)
