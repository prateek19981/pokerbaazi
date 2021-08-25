import * as React from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Quiz } from '../../../../components'
import { colors } from '@theme'

export interface QuizListProps {
  title?: string
}

export const QuizList: React.FunctionComponent<QuizListProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { quiz } = store.SchoolRootStore.SchoolCoursesStore

  return (
    <View style={{ backgroundColor: colors.palette.white, paddingTop: 20, paddingBottom: 11 }}>
      <ScrollView alwaysBounceVertical={true}>
        {quiz.map((item, index) => {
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
        })}
      </ScrollView>
    </View>

  )
}
)
