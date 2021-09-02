import React, { FunctionComponent, useEffect, useState } from 'react'
import { Alert, ScrollView } from 'react-native'

import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomSafeAreaView, LoadProgress, ScreenHeader, FilterButtonsMultple } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { LessonCard } from '../../poker-school/components/lesson-card/lesson-card'
import { styles } from './poker-school-free-lessons.style'
import { PromotionalCard } from '../../poker-school/components'

export interface SchoolFreeLessonsProps {}

const screenId = 'FreeLessons'

export const PokerSchoolFreeLessons: FunctionComponent<SchoolFreeLessonsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)

  const { freeLessonFilters, filteredFreeLessonsData, freeLessons } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = (selectedFilter) => {
    store.PokerSchoolStore.Courses.getFilterFreeLessons(selectedFilter)
  }

  const onPress = (item) => navigation.navigate('PokerSchoolVideoPlayer', {
    id: item.lessonId,
    title: item.title,
    description: item.description,
    videoURL: item.videoURL.split('v=')[1],
    list: freeLessons,
  })

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>

      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'All Free Lessons'}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isLoading
        ? <LoadProgress />
        : <>
          <FilterButtonsMultple filters={freeLessonFilters} style={styles.Filter} setDataFilter={getDataFilter} />
          <ScrollView style={styles.ScrollContainer}>
            {filteredFreeLessonsData.map((item) => {
              return (
                <LessonCard source={{ uri: item.thumbnail }}
                  lessonTitle={item.title}
                  lessonNumber={item.audience}
                  duration={item.duration} key={item.lessonId}
                  onPress={() => onPress(item)
                  }
                />
              )
            })}
            {homeScreenBanners.length
              ? <PromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> : null}
          </ScrollView>
        </>
      }
    </CustomSafeAreaView>
  )
},
)
