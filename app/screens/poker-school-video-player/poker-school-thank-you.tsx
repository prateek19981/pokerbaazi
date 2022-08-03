import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  ScreenHeader,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  // PokerSchoolPromotionalCard,
  LoadProgress,
  CustomTouchableOpacity,
  PokerSchoolBadgeEarnedModal,
  PokerSchoolEarnedBadgeCard,
} from '@components'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'
import StarFilled from './assets/star-filled.svg'
import StarUnfilled from './assets/star-unfilled.svg'
import { SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'
import { trackPokerSchoolEvent, TRACK_EVENTS } from '@utils'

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

  const { nextItem, starRating, ratingSubmitting, currentCourseId } = rootStore.PokerSchoolStore.Courses
  const { badgeAchieved, userBadgeModalData } = rootStore.PokerSchoolStore.Badge
  const [userRating, setUserRating] = useState(starRating)
  const [isVisible, setIsVisible] = useState(badgeAchieved.length > 0)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const rating = await rootStore.PokerSchoolStore.Courses.fetchVideoRating(screenId, videoId)
      // await rootStore.PokerSchoolStore.Badge.fetchEarnedBadge()
      setUserRating(rating)
      setIsLoading(false)
    })()

    return () => {
      // rootStore.PokerSchoolStore.Courses.resetRating()
    }
  }, [])

  const quizNavigationHandler = useCallback((quizId) => {
    trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, rootStore.AuthStore, { quiz_id: quizId, quiz_source: goBackRoute })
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
      id: videoId,
    }), [])

  const ratingHandler = async (rating) => {
    if (Object.values(starRating).filter((value) => value).length === rating) return
    for (let i = 1; i <= 5; i++) {
      userRating[i] = i <= rating
    }
    setUserRating(userRating)
    const payload = {
      videoId: videoId,
      individualRating: rating,
    }
    const result = await rootStore.PokerSchoolStore.Courses.postVideoRating(screenId, payload)
    if (!result) setUserRating(starRating)
  }

  const onHideLearningModal = () => {
    rootStore.PokerSchoolStore.Badge.resetBadgeAchieved()
    setIsVisible(false)
  }

  const onShowLearningModal = (item) => {
    rootStore.PokerSchoolStore.Badge.getBadgeModalData(item, 'View Badge')
    setIsVisible(true)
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
        {isLoading ? <LoadProgress visible={true} /> : <>
          <Text style={styles.ThankYou}>{translate('pokerSchoolStatic.thankYou')}</Text>
          <View style={styles.StarContainer} pointerEvents={ratingSubmitting ? 'none' : 'box-none'}>
            {Object.keys(userRating).map((i, index) => (
              <CustomTouchableOpacity key={index} onPress={() => ratingHandler(index + 1)} disabled={ratingSubmitting}>
                {userRating[index + 1] ? <StarFilled /> : <StarUnfilled />}
              </CustomTouchableOpacity>
            ))}
          </View>
          <ScrollView style={styles.ScrollContainer}>
          {/* uncomment next line for badge module */}
          {/* {currentCourseId?.length ? <PokerSchoolEarnedBadgeCard onShowLearningModal={onShowLearningModal}/> : null} */}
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
          </ScrollView>
        </>}
      </View>
      {/* uncomment next line for badge module */}
      {/* {currentCourseId?.length && !isEmpty(userBadgeModalData) ? <PokerSchoolBadgeEarnedModal data={userBadgeModalData} */}
      {/*  isVisible={isVisible} */}
      {/*  onHideModal={onHideLearningModal} /> : null} */}
    </View>
  )
})
