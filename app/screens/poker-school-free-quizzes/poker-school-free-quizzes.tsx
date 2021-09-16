import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, FlatList, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress, ScreenHeader, PokerSchoolQuizCard, PokerSchoolPromotionalCard } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

import { styles } from './poker-school-free-quizzes.style'

const screenId = 'PokerSchoolFreeQuizzes'

export interface PokerSchoolFreeQuizzesProps {}

export const PokerSchoolFreeQuizzes: FunctionComponent<PokerSchoolFreeQuizzesProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { freeQuizzes, userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Quiz.fetchFreeQuizzes(screenId)
      setIsLoading(false)
    })()
  }, [])

  const quizNavigationHandler = (quizId, quizList) => {
    store.PokerSchoolStore.Courses.updateActiveVideoList(quizList, 'freeQuiz')
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
    }
  }

  const renderItem = useCallback(({ item }) => {
    return (
      <PokerSchoolQuizCard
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
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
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

  const appBannerHandler = () => {
    Alert.alert('To be discussed')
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
        contentContainerStyle={styles.ListContentContainer}
        keyExtractor={(item) => item.quizId}
        data={freeQuizzes}
        renderItem={renderItem}
        ListEmptyComponent={listEmptyComponent}
        ItemSeparatorComponent={listItemSeparator}
      />
      {homeScreenBanners.length ? <View style={styles.PromotionalCardContainer}>
        <PokerSchoolPromotionalCard data={homeScreenBanners} onPress={appBannerHandler}/>
      </View> : null}</View>}
    </View>
  )
})
