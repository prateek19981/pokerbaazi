import React, { FunctionComponent, useEffect, useState } from 'react'
import { View, Alert, RefreshControl } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress, ScreenHeader, PokerSchoolQuizCard, PokerSchoolPromotionalCard } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { images, ScrollView } from '@utils'

import { styles } from './poker-school-free-quizzes.style'
import { SchoolQuizFinalStatus } from '@constants'

const screenId = 'PokerSchoolFreeQuizzes'

export interface PokerSchoolFreeQuizzesProps {}

export const PokerSchoolFreeQuizzes: FunctionComponent<PokerSchoolFreeQuizzesProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { freeQuizzes, userQuizzesResponses } = store.PokerSchoolStore.Quiz
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    await store.PokerSchoolStore.Quiz.fetchFreeQuizzes(screenId)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchData()
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }

  const quizNavigationHandler = (quizId, quizList) => {
    store.PokerSchoolStore.Courses.updateActiveList(quizList, 'freeQuiz')
    if (userQuizzesResponses[quizId]?.status === SchoolQuizFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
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

  const appBannerHandler = () => {
    Alert.alert('To be discussed')
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.allPracticeQuizzes`)}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      <ScrollView
        contentContainerStyle={styles.Container}
        style={styles.ListContentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
      >
        {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View> : freeQuizzes.length ? <>{freeQuizzes.map(item => <PokerSchoolQuizCard
          containerStyle={styles.Tile}
          title={item.quizTitle}
          question={item.questionCount}
          quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(item.quizId)}
          key={item.quizId}
          onPress={() => quizNavigationHandler(item.quizId, freeQuizzes)}
        />)}
        {/* {homeScreenBanners.length ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={appBannerHandler}/> : null} */}
        </> : <View style={styles.EmptyStateMessage}>
          {listEmptyComponent()}</View>}</ScrollView>
    </View>
  )
})
