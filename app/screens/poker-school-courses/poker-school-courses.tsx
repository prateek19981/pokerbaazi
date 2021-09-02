import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, StatusBar, FilterButtons } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { CourseCard } from '../../poker-school/components/course-card/course-card'

import { styles } from './poker-school-courses.style'
import { PromotionalCard } from '../../poker-school/components'

export interface SchoolCoursesProps {}

const screenId = 'PokerSchoolCourses'

export const PokerSchoolCourses: FunctionComponent<SchoolCoursesProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const [isLoading, setIsLoading] = useState(true)

  const { courseFilters, filteredCoursesData } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchCoursesList(screenId)
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = async (selectedFilter) => {
    store.PokerSchoolStore.Courses.getFilterCourses(selectedFilter)
    filterRef.selectedFilter = selectedFilter
  }

  const onPress = (item) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: item.courseId })

  return (
    <View style={styles.MainContainer}>
      <>
        <ScreenHeader containerStyle={styles.HeaderContainer}
          titleColor={colors.palette.black}
          backButtonColor={colors.palette.black}
          title={'All Courses'}
          barStyle={'dark-content'}
          backgroundColor={colors.palette.white} />
        {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}

      </>

      <>
        {isLoading ? <LoadProgress visible={true} />
          : <>
            <FilterButtons filters={courseFilters} style={styles.Filter} setDataFilter={getDataFilter} />
            <ScrollView style={styles.DataContainer}>
              {filteredCoursesData.map((item, index) => {
                return <CourseCard
                  key={index}
                  source={{ uri: `${item.thumbnail}` }}
                  onPress={() => onPress(item)}
                  courseTitle={item.name}
                  quizCount={item.quizCount}
                  videoCount={item.videoCount} />
              })}
              {homeScreenBanners.length
                ? <PromotionalCard data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> : null}
            </ScrollView>
          </>
        }
      </>
    </View>
  )
})
