import React, { FunctionComponent, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader,
  StatusBar,
  PokerSchoolCourseProgressCard
} from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-learning.style'
import { translate } from '@translate'
import { images } from '@utils'

export interface PokerSchoolLearningProps {}

export const PokerSchoolLearning: FunctionComponent<PokerSchoolLearningProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const { learningCourses } = store.PokerSchoolStore.Courses

  useEffect(() => {
    if (isFocused && learningCourses.length === 0) {
      (async () => {
        setIsLoading(true)
        await store.PokerSchoolStore.Courses.fetchLearningList()
        setIsLoading(false)
      })()
    }
  }, [isFocused])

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
    return <PokerSchoolCourseProgressCard
      source={item.thumbnail}
      onPress={() => onPressCourseCard(item)}
      courseTitle={item.name}
      quizCount={item.quizCount}
      videoCount={item.videoCount} />
  }

  const renderData = () => learningCourses

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.learning`)}
        barStyle={'dark-content'}
        backgroundColor={colors.palette.white} />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View>
        : <FlatList
          keyExtractor={(item, index) => String(index)}
          data={renderData()}
          renderItem={renderItem}
          contentContainerStyle={styles.DataContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={listEmptyComponent}
        />}
    </View>
  )
})
