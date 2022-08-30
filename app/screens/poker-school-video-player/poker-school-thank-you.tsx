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
  CustomImage,
  CustomImageBackground,
  CardView,
  PokerSchoolPromotionalCard,
} from '@components'
import { colors, Icon, palette } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'
import StarFilled from './assets/star-filled.svg'
import StarUnfilled from './assets/star-unfilled.svg'
import { FREEROLL_PRACTICE_TABS, SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'
import { Device, images, isEmpty, trackPokerSchoolEvent, TRACK_EVENTS } from '@utils'

export interface PokerSchoolThankYouProps {
  ratingObj: {
    ratings: number
  }
  route: {
    params: {
      nextItem: any
      goBackRoute: string
      videoId: string
      currentVideoData: any
    }
  }
}

const screenId = 'PokerSchoolThankYou'

export const PokerSchoolThankYou: FunctionComponent<PokerSchoolThankYouProps> = observer(({ route }) => {
  const rootStore = useStores()
  const navigation = useNavigation()

  const goBackRoute = route.params?.goBackRoute
  const videoId = route.params?.videoId
  const videoData = route.params?.currentVideoData

  // const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz

  const [isLoading, setIsLoading] = useState(true)

  const { nextItem, starRating, ratingSubmitting, currentCourseId, ratings } = rootStore.PokerSchoolStore.Courses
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

  const quizNavigationHandler = useCallback(
    (quizId) => {
      trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, rootStore.AuthStore, {
        quiz_id: quizId,
        quiz_source: goBackRoute,
      })
      const routeParams = { goBackRoute, quizId }
      if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
        navigation.navigate('PokerSchoolScores', routeParams)
      } else {
        navigation.navigate('PokerSchoolQuestionnaire', routeParams)
      }
    },
    [userQuizzesResponses],
  )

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
      videoId,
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

  const videoStatus = rootStore.PokerSchoolStore.Courses.getVideoStatus(nextItem.id)

  const UpcomingVideo = () => {
    return (
      <CustomTouchableOpacity
        onPress={() => videoNavigationHandler(nextItem.id)}
        style={styles.UpcomingVideoContainer}
        activeOpacity={1}
      >
        <View style={styles.ContainerVideoCard}>
          <View style={styles.DetailContainer}>
            <CustomImage source={{ uri: nextItem.thumbnail }} style={styles.Thumbnail} resizeMode={'cover'} />
            <Icon name="play-button-filled" size={48} color={colors.palette.black} style={styles.PlayIcon} />
          </View>
          <Text style={styles.UpcomingVideoContainerDescription} numberOfLines={2} lineBreakMode={'tail'}>
            {nextItem.description}
          </Text>
          <View style={styles.UpcomingVideoContainerTitle}>
            {videoStatus && (
              <Icon name={'tick-icon'} size={12} color={colors.palette.green22} style={styles.TickIcon} />
            )}
            <Text numberOfLines={1} style={styles.NextVideoTitle}>
              {nextItem.title}
            </Text>
          </View>
        </View>
        <Text style={styles.NextVideoDuration}>{nextItem.duration}</Text>
      </CustomTouchableOpacity>
    )
  }

  const RatingInfo = useCallback(() => {
    if (ratings.individualRating && !ratingSubmitting) {
      return (
        <View style={styles.RatingContainer}>
          <CustomImage
            source={images['poker_school_thank_you_bg']}
            style={styles.ThankYouBG}
          />
          <View style={styles.ThankYouRatingSection}>
            <Text style={styles.ThankYouReVisit}>Thank you for your review</Text>
            <View style={styles.StarContainerReVisit}>
              <View
                style={styles.StarContainerInnerReVisit}
                // pointerEvents={ratingSubmitting ? 'none' : 'box-none'}
              >
                {Object.keys(userRating).map((i, index) => (
                  <View style={styles.StarSection} key={index}>
                    {userRating[index + 1] ? (
                      <StarFilled height={16} width={20} />
                    ) : (
                      <StarUnfilled height={16} width={20} />
                    )}
                  </View>
                ))}
              </View>
              <Text style={styles.VideoRated}>
                {`You rated (${ratings.individualRating}/5)`}
              </Text>
            </View>
            <View style={styles.VideoRatedInfoContainer}>
              <View style={styles.VideoRatedTitle}>
                <Icon name={'play-circle'} color={colors.palette.white} />
                <Text
                  style={styles.VideoRatedTitleText}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                >
                  {videoData.title}
                </Text>
              </View>
              <View style={styles.VideoRatedDuration}>
                <Icon name={'watch'} color={colors.palette.white} />
                <Text style={styles.VideoRatedDurationText}>{videoData.duration}</Text>
              </View>
            </View>
          </View>
        </View>
      )
    } else if (userRating) {
      return (
        <View>
          <CustomImage
            source={images['poker_school_thank_you_bg']}
            style={styles.ThankYouBG}
          />
          <Text style={styles.ThankYou}>
            {ratings.individualRating ? 'Thank you for your review' : translate('pokerSchoolStatic.thankYou')}
          </Text>
          <View style={styles.ThankYouFirstVisitVideoInfoContainer}>
            <View style={styles.ThankYouFirstVisitVideoInfoTitleContainer}>
              <Icon name={'play-circle'} color={colors.palette.white} />
              <Text
                style={styles.VideoRatedTitleText}
                numberOfLines={1}
                ellipsizeMode={'tail'}
              >
                {videoData.title}
              </Text>
            </View>
            <View style={styles.VideoRatedDuration}>
              <Icon name={'watch'} color={colors.palette.white} />
              <Text style={styles.VideoRatedDurationText}>{videoData.duration}</Text>
            </View>
          </View>

          <View
            style={ratings.individualRating ? styles.StarContainerFilled : styles.StarContainer}
            pointerEvents={ratingSubmitting ? 'none' : 'box-none'}
          >
            {Object.keys(userRating).map((i, index) => (
              <CustomTouchableOpacity
                key={index}
                onPress={() => ratingHandler(index + 1)}
                disabled={!!ratings.individualRating}
              >
                {userRating[index + 1] ? (
                  <StarFilled height={ratings.individualRating ? 18 : 24} />
                ) : (
                  <StarUnfilled height={ratings.individualRating ? 18 : 24} />
                )}
              </CustomTouchableOpacity>
            ))}
          </View>
          <Text style={styles.IndividualRatingText}>
            {ratings.individualRating ? `You rated (${ratings.individualRating}/5)` : 'Rate video'}
          </Text>
        </View>
      )
    } else {
      return <></>
    }
  }, [ratings.individualRating])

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
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <>
            <RatingInfo />
            <ScrollView
              style={ratings.individualRating ? styles.ScrollContainerAfterRating : styles.ScrollContainer}
              scrollEnabled={Device.isSmallScreen}
            >
              {/* uncomment next line for badge module */}
              {/* {currentCourseId?.length ? <PokerSchoolEarnedBadgeCard onShowLearningModal={onShowLearningModal}/> : null} */}
              {nextItem !== null ? (
                <>
                  {/* <Text style={styles.NextHeading}>{translate('pokerSchoolStatic.next')}</Text> */}
                  <View>
                    {nextItem?.type === SchoolItemType.VIDEO ? (
                      <UpcomingVideo />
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
              ) : null}
              <CustomTouchableOpacity
                onPress={() =>
                  navigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.freeroll.name })
                }
                style={styles.GameCardImageContainer}
              >
                <CustomImage source={images['poker_school_freerolls_card']} height={86} style={styles.GameCardImage} />
              </CustomTouchableOpacity>
              <CustomTouchableOpacity
                onPress={() =>
                  navigation.navigate('HomePracticeGames', { screen: FREEROLL_PRACTICE_TABS.practice.name })
                }
                style={styles.GameCardImageContainer}
              >
                <CustomImage source={images['poker_school_practice_card']} height={86} style={styles.GameCardImage} />
              </CustomTouchableOpacity>
            </ScrollView>
          </>
        )}
      </View>
      {/* TODO: uncomment next line for badge module */}
      {/* {currentCourseId?.length && !isEmpty(userBadgeModalData) ? <PokerSchoolBadgeEarnedModal data={userBadgeModalData} */}
      {/*  isVisible={isVisible} */}
      {/*  onHideModal={onHideLearningModal} /> : null} */}
    </View>
  )
})
