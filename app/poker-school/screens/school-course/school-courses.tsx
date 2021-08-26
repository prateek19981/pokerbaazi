import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  ScrollView,
  View,
} from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView, LoadProgress,
  ScreenHeader, StatusBar,
} from '@components'
import { Device } from '@utils'
import { colors } from '@theme'

import { styles } from './school-course.style'
import { FilterButtons } from '../../components/filter-buttons/filter-buttons'
import { CourseCard } from '../../components/course-card/course-card'
import { useStores } from '@models'
import SceneView from 'react-native-tab-view/lib/typescript/src/SceneView'
import { PromotionalCard } from '../../components/promotional-card/promotional-card'

export interface SchoolCoursesProps {
}

const screenId = 'SchoolCourses'

const IMAGE_MAX_WIDTH = 500
export const SchoolCourses: FunctionComponent<SchoolCoursesProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const [isLoading, setIsLoading] = useState(true)
  const { fetchCoursesList, courses } = store.SchoolRootStore.SchoolCoursesStore
  const filter = [
    { name: 'all', title: 'ALL' },
    { name: 'hello', title: 'Beginner' },
    { name: 'world', title: 'Strategy' },
    { name: 'world122', title: 'Advance' },
    { name: 'world123', title: 'Intermediate' },
  ]

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchCoursesList(screenId)
      setIsLoading(false)
    })()
  }, [])

  // useEffect(() => {
  //   fetchCoursesList(screenId)
  // }, [])
  const promotionalData = [
    {
      id: 1,
      promotionalTitle: 'Play Cash Games',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.grey41,
      backgroundImage3x: './assets/cash-games.png',
    },
    {
      id: 2,
      promotionalTitle: 'Play Freerolls',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.brownB1,
      backgroundImage3x: './assets/cash-games.png',
    },
    {
      id: 3,
      promotionalTitle: 'Play Featured Tournament',
      promotionalSubTitle: 'Instant money withdrawal',
      buttonBackgroundColor: colors.palette.brownAD7,
      backgroundImage3x: './assets/cash-games.png',
    },
  ]

  const getDataFilter = async (selectedFilter) => {
    filterRef.selectedFilter = selectedFilter
  }

  return (
    <View style={styles.MainContainer} >
      <>
        <ScreenHeader containerStyle={styles.HeaderContainer}
          titleColor={colors.palette.black}
          backButtonColor={colors.palette.black}
          title={'All Courses'}
          barStyle={'dark-content'}
          backgroundColor={colors.palette.white} />
        {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
        <FilterButtons filters={filter} style={styles.Filter} setDataFilter={getDataFilter}/>
      </>

      <>
        {isLoading ? <LoadProgress visible={true} />
          : <ScrollView style={{ flex: 1, paddingHorizontal: 25 }}>
            {courses.map((item, index) => {
              return <CourseCard
                key={index}
                source={{ uri: `${item.thumbnail}` }}
                onPress={() => navigation.navigate('SchoolIndividualCourse', { courseId: item.courseId })}
                courseTitle={item.name}
                quizCount={item.quizCount}
                videoCount={item.videoCount} />
            })}
            {/* {promotionalData.length ? <View style={{ */}
            {/*  // marginHorizontal: 18, */}
            {/*  marginTop: 24, */}
            {/* }}> */}
            {/*  <PromotionalCard data={promotionalData} /> */}
            {/* </View> : null} */}
          </ScrollView>
        }
      </>
    </View>
  )
})
