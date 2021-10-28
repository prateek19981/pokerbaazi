import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, View, Text, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, PokerSchoolPromotionalCard } from '@components'
import { colors, fonts } from '@theme'
import { useStores } from '@models'

import { PokerSchoolChapterNavigator } from '../../navigation/poker-school-chapter-navigator'

import { styles } from './poker-school-chapter.style'
import { isEmpty } from '@utils'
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
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const chapterIdRef = useRef({ chapterId: route.params?.chapterId }).current

  const { fetchChapterDetails, chapterDetails } = store.PokerSchoolStore.Courses
  const { homeScreenBanners } = store.PokerSchoolStore.Home

  useEffect(() => {
    setNumLines(textShown ? undefined : 2)
  }, [textShown])

  const onTextLayout = (e) => {
    if (e.nativeEvent.lines.length > 2 && !textShown) {
      setNumLines(2)
      setShowMoreButton(true)
    }
  }

  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchChapterDetails(screenId, chapterIdRef.chapterId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    if (!isEmpty(chapterDetails)) {
      store.PokerSchoolStore.Courses.updateActiveList(chapterDetails.videoAndQuiz, 'chapter')
    }
  }, [chapterDetails])

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={chapterDetails.name}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white}
      />
      {
        isLoading
          ? <LoadProgress />
          : <ScrollView style={styles.Container}>
            <View style={styles.TagView}>
              <Text style={styles.Tag}>{chapterDetails.gameType}</Text>
              <Text style={styles.Tag}>{chapterDetails.audience}</Text>
              <View style={styles.BlankView} />
            </View>
            <Text style={styles.DescriptionTitle}>{translate('pokerSchoolStatic.description')}</Text>
              <Text onTextLayout={onTextLayout}
                // lineBreakMode={'clip'}
                textBreakStrategy={'highQuality'}
                numberOfLines={numLines}
                style={styles.DescriptionText}
              >
                {chapterDetails?.description}
              </Text>

                  <Text onPress={toggleTextShown} style={styles.ToggleText}>
                    {textShown ? 'Read Less' : 'Read More'}
                  </Text>

            <View style={styles.TabNavigator}>
              <PokerSchoolChapterNavigator />
            </View>
          </ScrollView>
      }
    </View>
  )
}
  ,
)
