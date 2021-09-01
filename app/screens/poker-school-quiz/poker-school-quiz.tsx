import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

import { PromotionalCard, Quiz } from '../../poker-school/components'
import { styles } from './poker-school-quiz.style'

const screenId = 'PokerSchoolQuiz'

export interface PokerSchoolQuizProps {}

export const PokerSchoolQuiz: FunctionComponent<PokerSchoolQuizProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { freeQuizzes, userResponses } = store.PokerSchoolStore.Quiz
  const { homeBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Quiz.fetchFreeQuizzes(screenId)
      setIsLoading(false)
    })()
  }, [])

  const quizNavigationHandler = (quizId, list) => {
    store.PokerSchoolStore.Quiz.updateActiveList(list)
    if (userResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolQuiz', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId })
    }
  }

  const renderItem = useCallback(({ item }) => {
    return (
      <Quiz
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress = {() => quizNavigationHandler(item.quizId, freeQuizzes)}
      />
    )
  }, [freeQuizzes])

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noTransactionsAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  const listItemSeparator = () => {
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
        ListEmptyComponent={listEmptyComponent}
        ItemSeparatorComponent={listItemSeparator}
      />
      {homeBanners.length ? <View style={styles.PromotionalCardContainer}>
        <PromotionalCard data={homeBanners} onPress={() => null}/>
      </View> : null}</View>}
    </View>
  )
})
