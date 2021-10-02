import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView, Alert } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  ScreenHeader,
  CustomYoutubeIframe,
  PokerSchoolBottomTile,
  PokerSchoolQuizCard,
  PokerSchoolBottomListModal,
  LoadProgress,
} from '@components'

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

  const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { videoStatus, currentItem } = rootStore.PokerSchoolStore.Courses
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz
  const { nextItem, activeList } = rootStore.PokerSchoolStore.Courses

  const { id: currentItemId } = props.route?.params || {}

  const [isLoading, setIsLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)

  const currentItemIdRef = useRef({ currentItemId: currentItemId }).current

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onHideModalHandler = () => {
    setIsVisible(false)
  }

  const onShowModalHandler = () => {
    setIsVisible(true)
  }

  const onTextLayout = useCallback((e) => {
    if (e.nativeEvent.lines.length > 3 && !textShown) {
      setShowMoreButton(true)
      setNumLines(3)
    }
  }, [textShown])

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  const fetchData = (currentItemId) => {
    rootStore.PokerSchoolStore.Courses.getCurrentItemFromActiveList(currentItemId)
    rootStore.PokerSchoolStore.Courses.getNextItemFromActiveList(currentItemId)
  }

  useEffect(() => {
    if (isFocused) {
      (async () => {
        setIsLoading(true)
        if (currentItemId) currentItemIdRef.currentItemId = currentItemId
        await fetchData(currentItemIdRef.currentItemId)
        setIsLoading(false)
      })()
    }
  }, [isFocused])

  const onVideoProgress = useCallback(async (currentVideoProgress) => {
    rootStore.PokerSchoolStore.Courses.setUserVideoViewedDuration(currentItemIdRef.currentItemId, currentVideoProgress.toFixed(1))
  }, [currentItemIdRef.currentItemId])

  const onChangeStateCustom = useCallback(async (state) => {
    if (state === 'ended') {
      if (videoStatus[currentItemIdRef.currentItemId]?.status !== 'completed') {
        const payload = {
          'componentId': currentItemIdRef.currentItemId,
          'componentType': 'video',
          'progressData': {
            'status': 'completed',
          },
        }
        await rootStore.PokerSchoolStore.Courses.postUserSchoolVideoProgress(screenId, payload)
      }
      navigation.navigate('PokerSchoolThankYou', { goBackRoute: 'PokerSchoolVideoPlayer', videoId: currentItemIdRef.currentItemId })
    }
  }, [currentItemIdRef.currentItemId])

  const quizNavigationHandler = (quizId) => {
    const routeParams = {
      goBackRoute: 'PokerSchoolVideoPlayer',
      quizId,
    }
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  const bottomListNavigationHandler = (currentItemId, itemType) => {
    if (currentItemId === currentItemIdRef.currentItemId) return
    if (itemType === 'quiz') {
      quizNavigationHandler(currentItemId)
    } else {
      fetchData(currentItemId)
      currentItemIdRef.currentItemId = currentItemId
    }
  }

  return (
    <View style={styles.Container}>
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
          : <><View style={styles.InnerContainer}>
            <View style={styles.VideoContainer}>
              <CustomYoutubeIframe
                videoId={currentItem.videoId}
                onVideoProgress={onVideoProgress}
                onChangeStateCustom = {onChangeStateCustom}
              />
            </View>
            <ScrollView style={styles.ContentContainer}>
              <Text numberOfLines={3}
                style={styles.Title}>{currentItem.title}</Text>
              <Text style={styles.DescriptionHeading}>{translate('pokerSchoolStatic.description')}</Text>
              <Text onTextLayout={onTextLayout}
                numberOfLines={numLines}
                style={styles.Description}
                ellipsizeMode='tail'>
                {currentItem.description}
              </Text>
              {showMoreButton
                ? (
                  <Text onPress={toggleTextShown} style={styles.ReadMore}>
                    {textShown ? 'Read Less' : 'Read More'}
                  </Text>
                  )
                : null}
              {nextItem.type === 'quiz'
                ? <>
                  <Text style={styles.PostVideoHeader}>
                    {translate('pokerSchoolStatic.postVideoQuiz')}
                  </Text>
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
          <PokerSchoolBottomTile
            item={nextItem}
            onPress={onShowModalHandler}
          />
          </>}
      <PokerSchoolBottomListModal
        list={activeList}
        visible={isVisible}
        onHideModal={onHideModalHandler}
        nextScreen={bottomListNavigationHandler}
      />
    </View>
  )
})
