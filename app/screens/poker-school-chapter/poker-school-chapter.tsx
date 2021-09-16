import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, View, Text, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, PokerSchoolPromotionalCard } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { PokerSchoolChapterNavigator } from '../../navigation/poker-school-chapter-navigator'

import { styles } from './poker-school-chapter.style'
import { isEmpty } from '@utils'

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
  const chapterIdRef = useRef({ chapterId: route.params?.chapterId }).current

  const { fetchChapterDetails, chapterDetails } = store.PokerSchoolStore.Courses
  const { homeScreenBanners } = store.PokerSchoolStore.Home

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchChapterDetails(screenId, chapterIdRef.chapterId)
      setIsLoading(false)
    })()
  }, [])

  useEffect(() => {
    if (!isEmpty(chapterDetails)) {
      store.PokerSchoolStore.Courses.updateActiveVideoList(chapterDetails.videoAndQuiz, 'chapter')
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
            <Text numberOfLines={2} style={styles.Title}>{chapterDetails.description}</Text>
            <View style={styles.TabNavigator}>
              <PokerSchoolChapterNavigator />
            </View>
            {homeScreenBanners.length ? <View style={styles.PromoCard}>
              <PokerSchoolPromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} />
            </View> : null}
          </ScrollView>
      }
    </View>
  )
})
