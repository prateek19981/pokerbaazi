import React, { FunctionComponent, useState } from 'react'
import { View, Text, Alert, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  ScreenHeader,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  PokerSchoolPromotionalCard,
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
    }
  }
}

const screenId = 'PokerSchoolThankYou'

export const PokerSchoolThankYou: FunctionComponent<PokerSchoolThankYouProps> = observer(({ route }) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const goBackRoute = route.params?.goBackRoute
  const { userQuizzesResponses } = rootStore.PokerSchoolStore.Quiz
  const [filled, setFilled] = useState({ 1: false, 2: false, 3: false, 4: false, 5: false })

  const { nextItem } = rootStore.PokerSchoolStore.Courses

  const quizNavigationHandler = (quizId) => {
    const routeParams = { goBackRoute: 'PokerSchoolThankYou', quizId }
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', routeParams)
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', routeParams)
    }
  }

  const videoNavigationHandler = (videoId) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: videoId,
  })

  const ratingHandler = (star) => {
    const tempRating = {
      1: true,
      2: false,
      3: false,
      4: false,
      5: false,
    }
    if (star > 1) {
      for (let i = 1; i <= star; i++) {
        tempRating[i] = true
      }
    }
    setFilled(tempRating)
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
      <View>
        <Text style={styles.ThankYou}>{translate('pokerSchoolStatic.thankYou')}</Text>
        <View style={styles.StarContainer}>
          {Object.keys(filled).map((i, index) => (
            <TouchableOpacity key={index} onPress={() => ratingHandler(index + 1)}>
              <CustomImage
                source={filled[index + 1] ? images['image_filled_star'] : images['image_unfilled_star']}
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
                  quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(nextItem.quizId)}
                  onPress={() => quizNavigationHandler(nextItem.id)}
                />
              ) : null}
            </View>
          </>
        )}
        {/* {homeScreenBanners.length ? ( */}
        {/*    <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> */}
        {/* ) : null} */}
      </View>
    </View>
  )
})
