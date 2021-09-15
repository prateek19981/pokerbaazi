import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { TouchableOpacity, View, Text, ScrollView, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  ScreenHeader,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  PokerSchoolPromotionalCard,
} from '@components'
import { Device, images } from '@utils'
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
  const { userQuizzesResponses, updateActiveList } = rootStore.PokerSchoolStore.Quiz

  const {
    nextItem,
    activeList,
  } = rootStore.PokerSchoolStore.Courses

  const quizNavigationHandler = (quizId, list) => {
    updateActiveList(list)
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolChapter', quizId, quizType: 'chapter' })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId, quizType: 'chapter' })
    }
  }

  const onPress = (item) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: item.id,
    title: item.title,
    description: item.description,
    videoURL: item.url.split('v=')[1],
    list: activeList,
  })

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.grey41}
        rightComponent={<Icon
          name={'header-cross'}
          size={24}
          color={colors.palette.grey41}
          onPress={() => navigation.navigate(goBackRoute)}
        />}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />

      <View>
        <Text style={styles.ThankYou}>{translate('pokerSchoolStatic.thankYou')}</Text>
        <View style={styles.StarContainer}>
          <CustomImage source={images['image_filled_star']} style={styles.IconStyle} />
          <CustomImage source={images['image_filled_star']} style={styles.IconStyle} />
          <CustomImage source={images['image_filled_star']} style={styles.IconStyle} />
          <CustomImage source={images['image_filled_star']} style={styles.IconStyle} />
          <CustomImage source={images['image_filled_star']} style={styles.IconStyle} />
        </View>

        {nextItem !== null &&
          <>
            <Text style={styles.NextHeading}>{translate('pokerSchoolStatic.next')}</Text>
            <View style={styles.NextItemContainer}>
              {nextItem?.type === 'video'
                ? <PokerSchoolLessonCard
                  lessonTitle={nextItem.description}
                  lessonNumber={nextItem.title}
                  duration={nextItem.duration}
                  source={nextItem.thumbnail}
                  videoStatus={rootStore.PokerSchoolStore.Courses.getVideoStatus(nextItem.id)}
                  onPress={() => onPress(nextItem)} /> : nextItem?.type === 'quiz'
                    ? <PokerSchoolQuizCard title={nextItem.quizTitle}
                      question={nextItem.questionCount}
                      quizStatus={rootStore.PokerSchoolStore.Quiz.getQuizStatus(nextItem.quizId)}
                      onPress={() => quizNavigationHandler(nextItem.quizId, activeList)}
                    /> : null}
            </View>
          </>}

        {homeScreenBanners.length
          ? <View style={styles.PromotionContainer}><PokerSchoolPromotionalCard data={homeScreenBanners}
            onPress={() => Alert.alert('To be discuss')} /></View> : null}
      </View>

    </View>
  )
},
)
