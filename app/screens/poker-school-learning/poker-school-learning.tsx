import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader,
  StatusBar,
  PokerSchoolCourseProgressCard,
  CustomTouchableOpacity, HeaderAddCashButton,
} from '@components'
import { colors } from '@theme'
import { useStores } from '@models'

import { translate } from '@translate'
import { images, randomNumberGenerator } from '@utils'

import { styles } from './poker-school-learning.styles'

export interface PokerSchoolLearningProps {}

export const PokerSchoolLearning: FunctionComponent<PokerSchoolLearningProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const randomNumberRef = useRef(randomNumberGenerator())

  // Do not remove videoStatus variable, it is being used to update progress here
  const { learningCourses, learningCoursesChapterDetails, videoStatus } = store.PokerSchoolStore.Courses

  useEffect(() => {
    if (isFocused && learningCourses?.length === 0) {
      (async () => {
        setIsLoading(true)
        await store.PokerSchoolStore.Courses.fetchSchoolLearningList()
        setIsLoading(false)
      })()
    }
  }, [isFocused])

  const onPressCourseCard = (item) => {
    store.PokerSchoolStore.Courses.updateLearningCourseDetails()
    store.PokerSchoolStore.Courses.updateCurrentCourseId(item.courseId)
    const videoId = store.PokerSchoolStore.Courses.getVideoToBePlayed(item.courseId)
    store.PokerSchoolStore.Courses.updateActiveList(learningCoursesChapterDetails[item.courseId], 'chapter')
    const routeParams = { goBackRoute: 'PokerSchoolLearning', id: videoId }
    navigation.navigate('PokerSchoolVideoPlayer', routeParams)
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
    />
  )

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.Courses.fetchSchoolLearningList()
    setRefreshing(false)
  }

  const renderItem = ({ item }) => {
    return <PokerSchoolCourseProgressCard
      source={item.thumbnail}
      onPress={() => onPressCourseCard(item)}
      courseTitle={item.name}
      quizCount={item.quizCount}
      videoCount={item.videoCount}
      courseProgress={store.PokerSchoolStore.Courses.getCourseProgress(item.courseId)}
    />
  }

  const getRightComponent = () => (
    <CustomTouchableOpacity style={styles.HeaderRightComponentContainer} onPress={() => navigation.navigate('Cashier')}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        avatarImage={store.AuthStore.avatarImage}
        activeAvatar={ store.AuthStore.activeAvatar}
        avatarExternalImage={store.AuthStore.avatarExternalImage}
        showUsername={false}
        leftContainerStyle={styles.LeftContainerLarge}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
        : <FlatList
          keyExtractor={item => item.courseId}
          data={learningCourses}
          renderItem={renderItem}
          contentContainerStyle={styles.DataContainer}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={listEmptyComponent}
        />}
    </View>
  )
})
