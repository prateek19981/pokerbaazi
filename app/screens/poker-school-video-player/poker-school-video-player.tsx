import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { TouchableOpacity, View, Text, ScrollView, Alert } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  ScreenHeader,
  SwipeModal,
  CustomYoutubeIframe,
  PokerSchoolBottomTile,
  PokerSchoolLessonCard,
  PokerSchoolQuizCard,
  PokerSchoolPromotionalCard,
} from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { styles } from './poker-school-video-player.style'
import { translate } from '@translate'

export interface PokerSchoolVideoProps {
  route: {
    params: {
      id: string,
      title: string,
      description: string,
      videoURL: string,
      list: any[]
    }
  }
}

const screenId = 'PokerSchoolVideoPlayer'

export const PokerSchoolVideoPlayer: FunctionComponent<PokerSchoolVideoProps> = observer(({ route }) => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { homeScreenBanners } = rootStore.PokerSchoolStore.Home
  const { id, title, description, videoURL, list } = route?.params || {}
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const { userQuizzesResponses, updateActiveList, getQuizStatus } = rootStore.PokerSchoolStore.Quiz

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  const [isVisible, setIsVisible] = useState(false)
  const [playing, setPlaying] = useState(false)
  const {
    nextItem,
    getNextItemFromActiveList,
    activeList,
    updateActiveVideoList,
  } = rootStore.PokerSchoolStore.Courses

  const quizNavigationHandler = (quizId, list) => {
    updateActiveList(list)
    if (userQuizzesResponses[quizId]?.status === 'completed') {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolQuiz', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolScores', quizId })
    }
  }

  const togglePlaying = useCallback(() => {
    setPlaying((prev) => !prev)
  }, [])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onHideModalHandler = () => {
    setIsVisible(false)
  }

  const onShowModalHandler = () => {
    setIsVisible(true)
  }

  const onPress = (item) => {
    const url = item.url.split('v=')[1]
    return (navigation.navigate('PokerSchoolVideoPlayer', {
      id: item.id,
      title: item.title,
      description: item.description,
      videoURL: url,
      list: activeList,
    })
    ,
    onHideModalHandler())
  }

  const onStateChange = useCallback(async (state) => {
    if (state === 'ended') {
      setPlaying(false)
      {
        const payload = {
          'componentId': id,
          'componentType': 'video',
          'progressData': {
            'status': 'completed',
          },
        }
        await rootStore.PokerSchoolStore.Courses.postUserSchoolVideoProgress(screenId, payload)
        // navigation.navigate('PokerSchoolScores', { goBackRoute, quizId })
      }
      // navigation.goBack() // Thanks screen
    }
  }, [])

  const onTextLayout = useCallback(
    (e) => {
      if (e.nativeEvent.lines.length > 3 && !textShown) {
        setShowMoreButton(true)
        setNumLines(3)
      }
    },
    [textShown],
  )

  useEffect(() => {
    getNextItemFromActiveList(id)
  })

  useEffect(() => {
    updateActiveVideoList(list)
  })
  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'Video'}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      <View style={styles.FX}>
        <View style={{ backgroundColor: colors.palette.black00 }}>
          <CustomYoutubeIframe
            key={id}
            height={Device.horizontalScale(211)}
            play={playing}
            videoId={videoURL}
            volume={10}
            onChangeState={onStateChange}
          />
        </View>

        <ScrollView style={styles.Scroll}>
          <Text numberOfLines={3}
            style={styles.Title}>{title}</Text>
          <Text style={styles.DescriptionHeading}>{translate('pokerSchoolStatic.description')}</Text>
          <Text onTextLayout={onTextLayout}
            numberOfLines={numLines}
            style={styles.Description}
            ellipsizeMode='tail'>
            {description}
          </Text>

          {showMoreButton ? (
            <Text onPress={toggleTextShown} style={styles.ReadMore}>
              {textShown ? 'Read Less' : 'Read More'}
            </Text>
          ) : null}

          {nextItem && nextItem?.type === 'quiz'
            ? <>
              <Text style={styles.PostVideoHeader}>
                {translate('pokerSchoolStatic.postVideoQuiz')}
              </Text>
              <PokerSchoolQuizCard title={'Quiz Title Nullam leo massa, Nullam Title Nullam leo ...'}
                question={'8'}
                time={9}
                quizStatus={'Start now'} /></> : null}

          {homeScreenBanners.length
            ? <View style={styles.PromotionCard}>
              <PokerSchoolPromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} />
            </View>
            : null}
        </ScrollView>
      </View>

      {nextItem && <View>{nextItem.type === 'quiz'
        ? <PokerSchoolBottomTile
          item={nextItem}
          onPress={onShowModalHandler}
        /> : <TouchableOpacity style={styles.StickyBottomTile} activeOpacity={0.6} onPress={onShowModalHandler}>
          <CustomImage source={{ uri: nextItem.thumbnail }}
            style={styles.BottomTileThumbnail} />
          <View style={styles.BottomTileTextContainer}>
            <Text numberOfLines={2} style={styles.BottomTileTitle}>
                Next: {nextItem.title}
            </Text>
            <Text numberOfLines={2} style={styles.BottomTileDescription}>
              {nextItem.description}
            </Text>
          </View>
          <Icon name={'table-arrow-down'} style={styles.BottomTileIcon} />
        </TouchableOpacity>}</View>}

      <SwipeModal
        isVisible={isVisible}
        onBackdropPress={onHideModalHandler}
        slideDirection={'bottom'}
        onModalHide={onHideModalHandler}
        animationOffset={-500}
        showHeader={true}
        modalStyle={styles.ModalStyle}
        backdropColor={colors.palette.transparent}
        containerStyle={styles.PlaylistModalContainer}
        contentContainerStyle={styles.PlaylistModal}
      >
        <ScrollView style={styles.TileListingScroll}>
          {activeList && activeList.map((item, index) => {
            if (item.type === 'quiz') {
              return (
                <PokerSchoolQuizCard
                  key={index}
                  title={item.quizTitle}
                  quizStatus={getQuizStatus(item.quizId)}
                  onPress={() => quizNavigationHandler(item.quizId, activeList)}
                  question={item.questionCount}
                  tileStyle={styles.QuizTile}
                />
              )
            } else {
              return <PokerSchoolLessonCard source={{ uri: item.thumbnail }}
                lessonTitle={item.title}
                lessonNumber={item.audience}
                duration={item.duration}
                key={index}
                onPress={() => onPress(item)}
              />
            }
          })}
        </ScrollView>
      </SwipeModal>
    </View>
  )
},
)
