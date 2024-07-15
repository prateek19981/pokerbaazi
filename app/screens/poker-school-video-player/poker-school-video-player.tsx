import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View, ScrollView } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader, CustomYoutubeIframe, PokerSchoolBottomTile, PokerSchoolQuizCard, PokerSchoolBottomListModal, LoadProgress, CustomSafeAreaView, GenericErrorLottie, CustomText } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import {
  Device,
  images,
  trackPokerSchoolEvent,
  randomNumberGenerator,
  TRACK_EVENTS,
  trackEventCleverTap,
  trackCustomBranchEvent,
} from '@utils'
import { SchoolItemType, SchoolQuizVideoFinalStatus } from '@constants'

import { styles } from './poker-school-video-player.style'

export interface PokerSchoolVideoProps {
  route: {
    params: {
      id: string,
      goBackRoute: string
    }
  }
}

const screenId = 'PokerSchoolVideoPlayer'

export const PokerSchoolVideoPlayer: FunctionComponent<PokerSchoolVideoProps> = observer((props) => {

  const navigation = useNavigation()
  const rootStore = useStores()
  const isFocused = useIsFocused()

  const { videoStatus, currentItem, nextItem, activeList, courseDetails, learningCoursesDetails, currentCourseId } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz

  const { id: currentItemId } = props.route?.params || {}
  const { goBackRoute } = props.route?.params || {}
  const currentItemIdRef = useRef({ currentItemId }).current

  const [isLoading, setIsLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState<number| undefined>(undefined)
  const [onVideoError, setOnVideoError] = useState(false)
  const [modalHeight, setModalHeight] = useState(0)
  const randomNumberRef = useRef(randomNumberGenerator())
  const sendVideoProgressEvery20SecRef = useRef({ secondsElapsed: 0 }).current

  const fetchData = (videoId: string) => {
    rootStore.PokerSchoolStore.Courses.getCurrentItemFromActiveList(videoId)
    rootStore.PokerSchoolStore.Courses.getNextItemFromActiveList(videoId)
  }

  const sendVideoProgressRequest = async (watchedDuration: number, currentVideoStatus: SchoolQuizVideoFinalStatus) => {
    const payload = {
      bulkData: [
        {
          componentId: currentItemIdRef.currentItemId,
          componentType: SchoolItemType.VIDEO,
          progressData: {
            status: currentVideoStatus,
            watchedTime: watchedDuration
          }
        }
      ]
    }
    await rootStore.PokerSchoolStore.Courses.postUserSchoolVideoProgress(screenId, payload)
  }

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  useEffect(() => {
    if (currentCourseId) {
      rootStore.PokerSchoolStore.Courses.setUserLastSeenCoursesVideo(currentCourseId, currentItemIdRef.currentItemId)
    }

    return () => {
      setShowMoreButton(false)
      setNumLines(undefined)
      setTextShown(false)
    }
  }, [currentItem])

  useEffect(() => {
    if (isFocused) {
      rootStore.PokerSchoolStore.Courses.getNextItemFromActiveList(currentItemIdRef.currentItemId)
    }
  }, [isFocused])

  useEffect(() => {
    setIsLoading(true)
    currentItemIdRef.currentItemId = currentItemId
    sendVideoProgressEvery20SecRef.secondsElapsed = 0
    fetchData(currentItemIdRef.currentItemId)
    setIsLoading(false)
  }, [props.route?.params])

  useEffect(() => {
    if (sendVideoProgressEvery20SecRef.secondsElapsed > 20) {
      const currentVideoStatus = (videoStatus[currentItemIdRef.currentItemId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) ? SchoolQuizVideoFinalStatus.COMPLETED : SchoolQuizVideoFinalStatus.INCOMPLETED
      sendVideoProgressRequest(videoStatus[currentItemIdRef.currentItemId]?.watchedTime, currentVideoStatus)
      sendVideoProgressEvery20SecRef.secondsElapsed = 0
    }
  }, [sendVideoProgressEvery20SecRef.secondsElapsed])

  useEffect(() => {
    return () => rootStore.PokerSchoolStore.Courses.resetCurrentItem()
  }, [])

  const onHideModalHandler = useCallback(() => {
    setIsVisible(false)
  }, [])

  const onShowModalHandler = useCallback(() => {
    setIsVisible(true)
  }, [])

  const onTextLayout = (e: { nativeEvent: { lines: string | any[] } }) => {
    if (e.nativeEvent.lines.length > 3 && !textShown) {
      setNumLines(3)
      setShowMoreButton(true)
    }
  }

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  const onVideoProgress = useCallback(async ({
    currentVideoProgress,
    eventElapsedSec,
    videoDurationPercentage,
  }) => {
    sendVideoProgressEvery20SecRef.secondsElapsed = sendVideoProgressEvery20SecRef.secondsElapsed + 1
    rootStore.PokerSchoolStore.Courses.setUserVideoWatchedDuration(currentItemIdRef.currentItemId, currentVideoProgress)
    if (Math.round(videoDurationPercentage * 100) === eventElapsedSec) {
      trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_100, rootStore.AuthStore, {
        video_source: goBackRoute,
        videoId: currentItemIdRef.currentItemId,
      })
    } else if (Math.round(videoDurationPercentage * 75) === eventElapsedSec) {
      trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_75, rootStore.AuthStore, {
        video_source: goBackRoute,
        videoId: currentItemIdRef.currentItemId,
      })
    } else if (Math.round(videoDurationPercentage * 50) === eventElapsedSec) {
      trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_50, rootStore.AuthStore, {
        video_source: goBackRoute,
        videoId: currentItemIdRef.currentItemId,
      })
    } else if (Math.round(videoDurationPercentage * 25) === eventElapsedSec) {
      trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_25, rootStore.AuthStore, {
        video_source: goBackRoute,
        videoId: currentItemIdRef.currentItemId,
      })
    }
  }, [currentItemIdRef.currentItemId])

  const onChangeStateCustom = useCallback(async (state: string) => {
      if (state === 'ended') {
        sendVideoProgressEvery20SecRef.secondsElapsed = 0
        if (videoStatus[currentItemIdRef.currentItemId]?.status !== SchoolQuizVideoFinalStatus.COMPLETED) {
          await sendVideoProgressRequest(videoStatus[currentItemIdRef.currentItemId]?.watchedTime, SchoolQuizVideoFinalStatus.COMPLETED)
          rootStore.PokerSchoolStore.Courses.checkIfCourseCompleted(currentCourseId, goBackRoute)

          // TODO: uncomment for badge module
          // await rootStore.PokerSchoolStore.Badge.fetchEarnedBadge()
          // await rootStore.PokerSchoolStore.Badge.getEarnedBadge()
        }
        navigation.navigate('PokerSchoolThankYou', { goBackRoute, videoId: currentItemIdRef.currentItemId, currentVideoData: currentItem })
      } else if (state === 'playing') {
        trackEventCleverTap(
          TRACK_EVENTS.VIDEO_CLICKED,
          { video_source: goBackRoute, videoId: currentItemIdRef.currentItemId, videoTitle: currentItem.title },
          true
        )
        trackCustomBranchEvent(TRACK_EVENTS.VIDEO_CLICKED, {
          video_source: goBackRoute,
          videoId: currentItemIdRef.currentItemId,
          videoTitle: currentItem.title
        })
      }
    },
    [currentItemIdRef.currentItemId, videoStatus]
  )

  const onErrorCustom = () => {
    setOnVideoError(true)
  }

  const quizNavigationHandler = useCallback((quizId: string | number) => {
    trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, rootStore.AuthStore, { quiz_id: quizId, quiz_source: goBackRoute })
    const routeParams = {
      goBackRoute,
      quizId
    }
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }, [userQuizzesResponses])

  const bottomListNavigationHandler = useCallback((currentItemId: string, itemType: SchoolItemType) => {
    if (itemType === SchoolItemType.QUIZ) {
      quizNavigationHandler(currentItemId)
    } else {
      if (currentItemIdRef.currentItemId !== currentItemId) sendVideoProgressEvery20SecRef.secondsElapsed = 0
      currentItemIdRef.currentItemId = currentItemId
      fetchData(currentItemIdRef.currentItemId)
    }
  }, [userQuizzesResponses])

  const onVideoReload = () => {
    setOnVideoError(false)
  }

  const onVideoErrorComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={false}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )

  const onLayout = (event: { nativeEvent: { layout: { height: any } } }) => {
    const { height } = event.nativeEvent.layout
    setModalHeight(height)
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <View onLayout={onLayout}>
        <ScreenHeader
          titleColor={colors.palette.black}
          backButtonColor={colors.palette.black}
          title={'Video'}
        />
      </View>
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/> : <>
        <View style={styles.InnerContainer}>
          <View style={styles.VideoContainer}>
            {onVideoError ? <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View>
              : <CustomYoutubeIframe
                videoId={currentItem.videoId}
                title={screenId}
                onVideoProgress={onVideoProgress}
                onChangeStateCustom={onChangeStateCustom}
                onErrorCustom={onErrorCustom}
                videoProgress={rootStore.PokerSchoolStore.Courses.getUserWatchedDuration(currentItemIdRef.currentItemId)}
              />}
          </View>
          <ScrollView style={styles.ContentContainer}>
            <CustomText numberOfLines={3}
              style={styles.Title}>{currentItem.title}</CustomText>
            <CustomText style={styles.DescriptionHeading}>{translate('pokerSchoolStatic.description')}</CustomText>
            <CustomText onTextLayout={onTextLayout}
              numberOfLines={numLines}
              style={styles.Description}
            >
              {currentItem.description.trim()}
            </CustomText>
            {showMoreButton
              ? (
                <CustomText onPress={toggleTextShown} style={styles.ReadMore}>
                  {textShown ? translate('pokerSchoolStatic.readLess') : translate('pokerSchoolStatic.readMore')}
                </CustomText>
                )
              : null}
            {nextItem.type === SchoolItemType.QUIZ
              ? <>
                <CustomText style={styles.PostVideoHeader}>
                  {translate('pokerSchoolStatic.postVideoQuiz')}
                </CustomText>
                <PokerSchoolQuizCard
                  title={nextItem.quizTitle}
                  containerStyle={styles.QuizTile}
                  question={nextItem.questionCount}
                  quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(nextItem.id)}
                  onPress={() => quizNavigationHandler(nextItem.id)}
                /></>
              : null}

            {/* {homeScreenBanners.length */}
            {/*  ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> : null} */}
          </ScrollView>
        </View>
        <PokerSchoolBottomTile item={nextItem} onPress={onShowModalHandler} />
      </>}
      <PokerSchoolBottomListModal
        style={{ height: modalHeight }}
        list={activeList}
        visible={isVisible}
        onHideModal={onHideModalHandler}
        nextScreen={bottomListNavigationHandler}
        courseName={courseDetails.name || learningCoursesDetails[currentCourseId]?.name}
        currentSelectedCard={currentItemIdRef.currentItemId}
      />
    </CustomSafeAreaView>
  )
})
