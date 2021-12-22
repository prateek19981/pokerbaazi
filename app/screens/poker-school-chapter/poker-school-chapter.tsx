import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { PokerSchoolChapterNavigator } from '../../navigation/poker-school-chapter-navigator'

import { styles } from './poker-school-chapter.style'
import { images, randomNumberGenerator } from '@utils'
import { translate } from '@translate'

export interface SchoolChapterProps {
  route: {
    params: {
      chapterId: string
    }
  }
}

const screenId = 'PokerSchoolChapter'

export const PokerSchoolChapter: FunctionComponent<SchoolChapterProps> = observer(({ route }) => {

  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [numLines, setNumLines] = useState(undefined)
  const [totalNumLines, setTotalNumLines] = useState(undefined)
  const chapterIdRef = useRef({ chapterId: route.params?.chapterId }).current
  const randomNumberRef = useRef(randomNumberGenerator())

  const { chapterDetails, chapterTabs, currentCourseId, courseChapterDetails } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchChapterDetails(screenId, chapterIdRef.chapterId)
      await store.PokerSchoolStore.Courses.fetchCourseDetails(screenId, currentCourseId)
      setIsLoading(false)
    })()
    return () => {
      store.PokerSchoolStore.Courses.resetChapterDetails()
    }
  }, [])

  const onTextLayout = (e) => {
    if (!totalNumLines) {
      setTotalNumLines(e.nativeEvent.lines.length)
      setNumLines(2)
    }
    if (e.nativeEvent.lines.length > 2) {
      setShowMoreButton(true)
    }
  }

  const toggleTextShown = () => {
    if (numLines < totalNumLines) {
      setNumLines(totalNumLines)
    } else {
      setNumLines(2)
    }
  }

  useEffect(() => {
    if (courseChapterDetails.length > 0) {
      store.PokerSchoolStore.Courses.updateActiveList(courseChapterDetails, 'chapter')
    }
  }, [courseChapterDetails])

  const fetchData = async () => {
    setIsLoading(true)
    await store.PokerSchoolStore.Courses.fetchChapterDetails(screenId, chapterIdRef.chapterId)
    setIsLoading(false)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
      actionText={translate(`pokerSchoolStatic.tryAgain`)}
      onPress={fetchData}
    />
  )

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={chapterDetails?.chapterId?.length > 0 && chapterDetails.name}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white}
      />
      {
        isLoading
          ? <LoadProgress />
          : chapterDetails?.chapterId?.length > 0 ? <ScrollView style={styles.Container}>
            <View style={styles.TagView}>
              <Text style={styles.Tag}>{chapterDetails.gameType.toLowerCase() === 'holdem' ? translate(`pokerSchoolStatic.texasHoldem`) : chapterDetails.gameType}</Text>
              <Text style={styles.Tag}>{chapterDetails.audience}</Text>
            </View>
            <Text style={styles.DescriptionTitle}>{translate('pokerSchoolStatic.description')}</Text>
            <Text
              onTextLayout={onTextLayout}
              numberOfLines={numLines}
              style={styles.DescriptionText}
            >
              {chapterDetails?.description}
            </Text>
            {showMoreButton ? <Text onPress={toggleTextShown} style={styles.ToggleText}>
              {totalNumLines > numLines ? translate(`pokerSchoolStatic.readMore`) : translate(`pokerSchoolStatic.readLess`)}
            </Text> : null}
            <View style={styles.TabNavigator}>
              <PokerSchoolChapterNavigator tabs = {chapterTabs}/>
            </View>
          </ScrollView> : <View style={styles.EmptyStateMessage}>
            {listEmptyComponent()}
          </View>
      }
    </View>
  )
})
