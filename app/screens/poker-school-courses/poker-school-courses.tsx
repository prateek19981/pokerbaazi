import React, { FunctionComponent, useEffect, useState } from 'react'
import { Alert, RefreshControl, ScrollView, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  FilterButtons,
  GenericErrorLottie,
  LoadProgress,
  PokerSchoolCourseCard,
  PokerSchoolPromotionalCard,
  ScreenHeader,
  StatusBar,
} from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-courses.style'
import { translate } from '@translate'
import { images } from '@utils'

export interface SchoolCoursesProps {}

const screenId = 'PokerSchoolCourses'

export const PokerSchoolCourses: FunctionComponent<SchoolCoursesProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const { coursesFilters, filteredCourses } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchCoursesList(screenId)
      setIsLoading(false)
    })()
  }, [])

  const getDataFilter = async (selectedFilter) => {
    store.PokerSchoolStore.Courses.getFilteredCourses(selectedFilter)
  }

  const onPressCourseCard = (item) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: item.courseId })

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.Courses.fetchCoursesList(screenId)
    setRefreshing(false)
  }

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.allCourses`)}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      <>
        {isLoading ? <LoadProgress visible={true} />
          : filteredCourses.length ? <>
            <FilterButtons filters={coursesFilters} style={styles.Filter} setDataFilter={getDataFilter} />
            <ScrollView style={styles.DataContainer} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}>
              {filteredCourses.map((item, index) => {
                return item.videoCount !== 0 && <PokerSchoolCourseCard
                  key={index}
                  source={item.thumbnail}
                  onPress={() => onPressCourseCard(item)}
                  courseTitle={item.name}
                  quizCount={item.quizCount}
                  videoCount={item.videoCount} />
              })}
              {/* {homeScreenBanners.length */}
              {/*  ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> : null} */}
            </ScrollView>
          </> : <View style={styles.EmptyStateMessage}>
            {listEmptyComponent()}
          </View>
        }
      </>
    </View>
  )
})
