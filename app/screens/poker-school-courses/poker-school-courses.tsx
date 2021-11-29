import React, { FunctionComponent, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  PokerSchoolFilterButtons,
  GenericErrorLottie,
  LoadProgress,
  PokerSchoolCourseCard,
  ScreenHeader,
  StatusBar,
} from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-courses.style'
import { translate } from '@translate'
import { images } from '@utils'

export interface SchoolCoursesProps {}

export const PokerSchoolCourses: FunctionComponent<SchoolCoursesProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const { coursesFilters, filteredCourses, resetFilters } = store.PokerSchoolStore.Courses

  useEffect(() => {
    if (isFocused && filteredCourses.length === 0) {
      (async () => {
        setIsLoading(true)
        await store.PokerSchoolStore.Courses.fetchCoursesList()
        setIsLoading(false)
      })()
    }
  }, [isFocused])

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
    await store.PokerSchoolStore.Courses.fetchCoursesList()
    setRefreshing(false)
  }

  const renderItem = ({ item }) => {
    return item.videoCount !== 0 && <PokerSchoolCourseCard
      source={item.thumbnail}
      onPress={() => onPressCourseCard(item)}
      courseTitle={item.name}
      quizCount={item.quizCount}
      videoCount={item.videoCount} />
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
      {filteredCourses.length > 0 &&
      <PokerSchoolFilterButtons filters={coursesFilters} style={styles.Filter} setDataFilter={getDataFilter} reloading={refreshing} focused={resetFilters}/>}
      {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View>
        : <FlatList
          keyExtractor={(item, index) => String(index)}
          data={filteredCourses}
          renderItem={renderItem}
          contentContainerStyle={styles.DataContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={listEmptyComponent}
        />}
    </View>
  )
})
