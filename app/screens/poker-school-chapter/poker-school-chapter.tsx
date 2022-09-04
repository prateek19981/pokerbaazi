import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress, ScreenHeader, ReadMoreReadLess, CustomText } from '@components'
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
  }, [])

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
              <CustomText style={styles.Tag}>{chapterDetails.gameType.toLowerCase() === 'holdem' ? translate(`pokerSchoolStatic.texasHoldem`) : chapterDetails.gameType}</CustomText>
              <CustomText style={styles.Tag}>{chapterDetails.audience}</CustomText>
            </View>
            <CustomText style={styles.DescriptionTitle}>{translate('pokerSchoolStatic.description')}</CustomText>
            <ReadMoreReadLess text={chapterDetails?.description.trim()} numberOfLines={2}/>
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
