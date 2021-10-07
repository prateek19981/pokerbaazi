import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View, Text, Alert, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  ScreenHeader,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  PokerSchoolPromotionalCard,
  LoadProgress,
} from '@components'
import { images } from '@utils'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'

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

  const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz

  const [isLoading, setIsLoading] = useState(true)

  const { nextItem, starRating, ratings } = rootStore.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await rootStore.PokerSchoolStore.Courses.fetchVideoRating(screenId, videoId)
      setIsLoading(false)
    })()

    return () => {
      rootStore.PokerSchoolStore.Courses.resetRating()
    }
  }, [])

  const quizNavigationHandler = useCallback((quizId) => {
    const routeParams = { goBackRoute, quizId }
    if (userQuizzesResponses[quizId]?.status === 'completed') {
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
    const payload = {
      videoId: videoId,
      individualRating: rating
    }
    await rootStore.PokerSchoolStore.Courses.postVideoRating(screenId, payload)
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
        <View style={styles.StarContainer}>
          {Object.keys(starRating).map((i, index) => (
            <TouchableOpacity key={index} onPress={() => ratingHandler(index + 1)} disabled={!!ratings.individualRating}>
              <CustomImage
                source={starRating[index + 1] ? images['image_filled_star'] : images['image_unfilled_star']}
                style={styles.IconStyle}
              />
            </TouchableOpacity>
          ))}
        </View>

        {nextItem !== null && (
          <>
            <Text style={styles.NextHeading}>{translate('pokerSchoolStatic.next')}</Text>
            <View style={styles.NextItemContainer}>
              {nextItem?.type === 'video' ? (
                <PokerSchoolLessonCard
                  lessonTitle={nextItem.description}
                  lessonNumber={nextItem.title}
                  duration={nextItem.duration}
                  source={nextItem.thumbnail}
                  videoStatus={rootStore.PokerSchoolStore.Courses.getVideoStatus(nextItem.id)}
                  onPress={() => videoNavigationHandler(nextItem.id)}
                />
              ) : nextItem?.type === 'quiz' ? (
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
