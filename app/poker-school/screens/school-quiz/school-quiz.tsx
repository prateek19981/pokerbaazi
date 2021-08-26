import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './school-quiz.style'
import { PromotionalCard, Quiz } from '../../components'

const screenId = 'SchoolQuiz'

export interface SchoolQuizProps {
}

export const SchoolQuiz: FunctionComponent<SchoolQuizProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { freeQuizzes, fetchFreeQuizzes, getQuizStatus, userResponses } = rootStore.SchoolRootStore.SchoolQuizStore
  const { homeBanners } = rootStore.SchoolRootStore.SchoolHomeStore
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchFreeQuizzes(screenId)
      setIsLoading(false)
    })()
  }, [])

  const quizNavigationHandler = (quizId) => {
    if (userResponses[quizId]?.status === 'completed') {
      navigation.navigate('Score', { goBackRoute: 'SchoolQuiz', quizId })
    } else {
      navigation.navigate('Questionnaire', { goBackRoute: 'Score', quizId })
    }
  }

  const renderItem = useCallback(({ item }) => {
    return (
      <Quiz
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress = {() => quizNavigationHandler(item.quizId)}
      />
    )
  }, [])

  const getItemSeparator = () => {
    return (
      <View style={styles.ItemSeparator}/>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Quiz'}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isLoading ? <LoadProgress visible={true}/> : <View><FlatList
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={(item) => item.quizId}
        data={freeQuizzes}
        renderItem={renderItem}
        ItemSeparatorComponent={getItemSeparator}
      />
      {homeBanners.length ? <View style={styles.PromotionalCardContainer}>
        <PromotionalCard data={homeBanners} onPress={() => null}/>
      </View> : null}</View>}
    </View>
  )
})
