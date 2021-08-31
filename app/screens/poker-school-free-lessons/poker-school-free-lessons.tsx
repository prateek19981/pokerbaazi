import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomSafeAreaView, LoadProgress, ScreenHeader, FilterButtons } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { LessonCard } from '../../poker-school/components/lesson-card/lesson-card'
import { styles } from './poker-school-free-lessons.style'

export interface SchoolFreeLessonsProps {}

const screenId = 'FreeLessons'

export const PokerSchoolFreeLessons: FunctionComponent<SchoolFreeLessonsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)
  const filterRef = useRef({ selectedFilter: 'all' }).current

  const { freeLessonFilters, filteredFreeLessonsData } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = (selectedFilter) => {
    store.PokerSchoolStore.Courses.getFilterFreeLessons(selectedFilter)
    filterRef.selectedFilter = selectedFilter
  }

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>

      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={'All Free Lessons'}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />

      {
        isLoading
          ? <LoadProgress />
          : <>
            <FilterButtons filters={freeLessonFilters} style={styles.Filter} setDataFilter={getDataFilter} />
            <ScrollView style={styles.MH}>
              {filteredFreeLessonsData.map((item) => {
                return (
                  <LessonCard source={{ uri: item.thumbnail }}
                    lessonTitle={item.title}
                    lessonNumber={item.audience}
                    duration={item.duration} key={item.lessonId}
                    onPress={() => navigation.navigate('PokerSchoolVideoPlayer', {
                      title: item.title,
                      description: item.description,
                      videoURL: 'aE4E-6HSKk4',
                    })
                    }
                  />
                )
              })}

              {/* {promotionalData.length ? <View style={{ */}
              {/*  // marginHorizontal: 18, */}
              {/*  marginTop: 24, */}
              {/* }}> */}
              {/*  <PromotionalCard data={promotionalData} /> */}
              {/* </View> : null} */}
            </ScrollView>
          </>
      }

    </CustomSafeAreaView>
  )
},
)
