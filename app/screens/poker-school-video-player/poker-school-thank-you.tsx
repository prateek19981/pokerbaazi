import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  ScreenHeader,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  // PokerSchoolPromotionalCard,
  LoadProgress,
  CustomTouchableOpacity,
} from '@components'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'
import StarFilled from './assets/star-filled.svg'
import StarUnfilled from './assets/star-unfilled.svg'
import { SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'

export interface PokerSchoolThankYouProps {
  ratingObj: {
    ratings: number;
  }
  route: {
    params: {
      nextItem: any
      goBackRoute: string
      videoId: string
    }
  }
}

const screenId = 'PokerSchoolThankYou'

export const PokerSchoolThankYou: FunctionComponent<PokerSchoolThankYouProps> = observer(({ route }) => {
  const rootStore = useStores()
  const navigation = useNavigation()

  const goBackRoute = route.params?.goBackRoute
  const videoId = route.params?.videoId

  // const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz

  const [isLoading, setIsLoading] = useState(true)

  const { nextItem, starRating, ratingSubmitting } = rootStore.PokerSchoolStore.Courses
  const [userRating, setUserRating] = useState(starRating)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const rating = await rootStore.PokerSchoolStore.Courses.fetchVideoRating(screenId, videoId)
      setUserRating(rating)
      setIsLoading(false)
    })()

    return () => {
      rootStore.PokerSchoolStore.Courses.resetRating()
    }
  }, [])

  const quizNavigationHandler = useCallback((quizId) => {
    const routeParams = { goBackRoute, quizId }
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }, [userQuizzesResponses])

  const videoNavigationHandler = useCallback((videoId) =>
    navigation.navigate('PokerSchoolVideoPlayer', {
      goBackRoute,
      id: videoId
    }), [])

  const ratingHandler = async (rating) => {
    if (Object.values(starRating).filter((value) => value).length === rating) return
    for (let i = 1; i <= 5; i++) {
      userRating[i] = i <= rating
    }
    setUserRating(userRating)
    const payload = {
      videoId: videoId,
      individualRating: rating
    }
    const result = await rootStore.PokerSchoolStore.Courses.postVideoRating(screenId, payload)
    if (!result) setUserRating(starRating)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.grey41}
        rightComponent={
          <Icon
            name={'header-cross'}
            size={24}
            color={colors.palette.grey41}
            onPress={() => navigation.navigate(goBackRoute)}
          />
        }
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white}
      />
      <View style={styles.InnerContainer}>
        {isLoading ? <LoadProgress visible={true} /> : <><Text style={styles.ThankYou}>{translate('pokerSchoolStatic.thankYou')}</Text>
        <View style={styles.StarContainer} pointerEvents={ratingSubmitting ? 'none' : 'box-none'}>
          {Object.keys(userRating).map((i, index) => (
            <CustomTouchableOpacity key={index} onPress={() => ratingHandler(index + 1)} disabled={ratingSubmitting}>
              {userRating[index + 1] ? <StarFilled/> : <StarUnfilled/>}
            </CustomTouchableOpacity>
          ))}
        </View>
        {nextItem !== null && (
          <>
            <Text style={styles.NextHeading}>{translate('pokerSchoolStatic.next')}</Text>
            <View style={styles.NextItemContainer}>
              {nextItem?.type === SchoolItemType.VIDEO ? (
                <PokerSchoolLessonCard
                  lessonTitle={nextItem.description}
                  lessonNumber={nextItem.title}
                  duration={nextItem.duration}
                  source={nextItem.thumbnail}
                  videoStatus={rootStore.PokerSchoolStore.Courses.getVideoStatus(nextItem.id)}
                  onPress={() => videoNavigationHandler(nextItem.id)}
                />
              ) : nextItem?.type === SchoolItemType.QUIZ ? (
                <PokerSchoolQuizCard
                  title={nextItem.quizTitle}
                  containerStyle={styles.QuizTile}
                  question={nextItem.questionCount}
                  quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(nextItem.id)}
                  onPress={() => quizNavigationHandler(nextItem.id)}
                />
              ) : null}
            </View>
          </>
        )}
        {/* {homeScreenBanners.length ? ( */}
        {/*    <PokerSchoolPromotionalCard containerStyle={styles.ThankYouPromotionalCard} data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> */}
        {/* ) : null} */}</>}
      </View>
    </View>
  )
})
