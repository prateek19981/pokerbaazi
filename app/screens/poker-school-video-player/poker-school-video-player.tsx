import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView, Alert, Platform } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  ScreenHeader,
  CustomYoutubeIframe,
  PokerSchoolBottomTile,
  PokerSchoolQuizCard,
  PokerSchoolPromotionalCard, PokerSchoolBottomListModal, LoadProgress,
} from '@components'

import { Device } from '@utils'
import { colors } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'

export interface PokerSchoolVideoProps {
  route: {
    params: {
      id: string
    }
  }
}

const screenId = 'PokerSchoolVideoPlayer'

export const PokerSchoolVideoPlayer: FunctionComponent<PokerSchoolVideoProps> = observer((props) => {

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const rootStore = useStores()

  const [isVisible, setIsVisible] = useState(false)
  const [playing, setPlaying] = useState(false)
  const playerRef = useRef(null)

  const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { videoStatus, currentItem } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz
  const { nextItem, activeList } = rootStore.PokerSchoolStore.Courses

  const { id: currentItemId } = props.route?.params || {}

  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const [isLoading, setIsLoading] = useState(true)
  const currentItemIdRef = useRef({ currentItemId: currentItemId }).current

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  const videoElapsedDuration = async () => {
    const elapsedSec = await playerRef.current.getCurrentTime() // this is a promise. dont forget to await
    rootStore.PokerSchoolStore.Courses.setUserVideoViewedDuration(currentItem?.videoId, elapsedSec.toFixed(1))
  }

  useEffect(() => {
    if (isFocused) {
      (async () => {
        setIsLoading(true)
        if (currentItemId) currentItemIdRef.currentItemId = currentItemId
        await rootStore.PokerSchoolStore.Courses.getCurrentItemFromActiveList(currentItemIdRef.currentItemId)
        await rootStore.PokerSchoolStore.Courses.getNextItemFromActiveList(currentItemIdRef.currentItemId)
        setIsLoading(false)
      })()
    }

    return () => {
      videoElapsedDuration()
    }

  }, [isFocused])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onHideModalHandler = () => {
    setIsVisible(false)
  }

  const onShowModalHandler = () => {
    setIsVisible(true)
  }

  const fetchNextButtonData = (currentItemId) => {
    rootStore.PokerSchoolStore.Courses.getCurrentItemFromActiveList(currentItemId)
    rootStore.PokerSchoolStore.Courses.getNextItemFromActiveList(currentItemId)
  }

  const onStateChange = useCallback(async (state) => {
    videoElapsedDuration()
    if (state === 'ended') {
      setPlaying(false)
      if (videoStatus[currentItemId]?.status !== 'completed') {
        const payload = {
          'componentId': currentItemId,
          'componentType': 'video',
          'progressData': {
            'status': 'completed',
          },
        }
        await rootStore.PokerSchoolStore.Courses.postUserSchoolVideoProgress(screenId, payload)
      }
      navigation.navigate('PokerSchoolThankYou', { nextItem: nextItem, goBackRoute: 'PokerSchoolVideoPlayer' })
    }
  }, [])

  const onTextLayout = useCallback((e) => {
    if (e.nativeEvent.lines.length > 3 && !textShown) {
      setShowMoreButton(true)
      setNumLines(3)
    }
  }, [textShown])

  const nextButtonHandler = (currentItemId, itemType) => {
    if (currentItemId === currentItemIdRef.currentItemId && (videoStatus[currentItemId]?.status === 'completed')) return
    (async () => videoElapsedDuration())()
    fetchNextButtonData(currentItemId)
    if (itemType === 'quiz') {
      const routeParams = {
        goBackRoute: 'PokerSchoolVideoPlayer',
        quizId: currentItemId,
      }
      if (userQuizzesResponses[currentItemId]?.status === 'completed') {
        navigation.navigate('PokerSchoolScores', routeParams)
      } else {
        navigation.navigate('PokerSchoolQuestionnaire', routeParams)
      }
    }
    const currentItemType = rootStore.PokerSchoolStore.Courses.getCurrentItemFromActiveList(currentItemId).type
    if (currentItemType === 'video') {
      currentItemIdRef.currentItemId = currentItemId
    }
  }

  const quizNavigationHandler = (quizId) => {
    (async () => videoElapsedDuration())()
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolChapter', quizId, quizType: 'chapter' })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId, quizType: 'chapter' })
    }
  }

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Video'}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white}
      />
      {
        isLoading
          ? <LoadProgress visible={true} />
          : <><View style={styles.FX}>
            <View style={styles.CustomYoutubeIframeView}>
              {currentItem && <CustomYoutubeIframe
                webViewStyle={styles.WebView}
                webViewProps={{
                  renderToHardwareTextureAndroid: true,
                  androidLayerType:
                Platform.OS === 'android' && Platform.Version <= 22 ? 'hardware' : 'none',
                }}
                ref={playerRef}
                height={Device.horizontalScale(211)}
                play={playing}
                videoId={currentItem?.videoId}
                volume={10}
                onChangeState={onStateChange}
              />}
            </View>
            <ScrollView style={styles.Scroll}>
              <Text numberOfLines={3}
                style={styles.Title}>{currentItem?.title}</Text>
              <Text style={styles.DescriptionHeading}>{translate('pokerSchoolStatic.description')}</Text>
              <Text onTextLayout={onTextLayout}
                numberOfLines={numLines}
                style={styles.Description}
                ellipsizeMode='tail'>
                {currentItem?.description}
              </Text>
              {showMoreButton
                ? (
                  <Text onPress={toggleTextShown} style={styles.ReadMore}>
                    {textShown ? 'Read Less' : 'Read More'}
                  </Text>
                )
                : null}
              {nextItem?.type === 'quiz'
                ? <>
                  <Text style={styles.PostVideoHeader}>
                    {translate('pokerSchoolStatic.postVideoQuiz')}
                  </Text>
                  <PokerSchoolQuizCard title={nextItem.quizTitle}
                    question={nextItem.questionCount}
                    quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(nextItem.id)}
                    onPress={() => quizNavigationHandler(nextItem.id)}
                  /></>
                : null}

              {homeScreenBanners.length
                ? <View style={styles.PromotionCard}>
                  <PokerSchoolPromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} />
                </View>
                : null}
            </ScrollView>
          </View>
          <PokerSchoolBottomTile
            item={nextItem}
            onPress={onShowModalHandler}
          />
          </>}
      <PokerSchoolBottomListModal
        list={activeList}
        visible={isVisible}
        onHideModal={onHideModalHandler}
        nextScreen={nextButtonHandler}
      />
    </View>
  )
})
