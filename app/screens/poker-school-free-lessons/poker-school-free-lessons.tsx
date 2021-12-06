import React, { FunctionComponent, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'

import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  FilterButtonsMultiple,
  PokerSchoolLessonCard,
  GenericErrorLottie,
} from '@components'
import { Device, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-free-lessons.style'
import { translate } from '@translate'

export interface SchoolFreeLessonsProps {}

const screenId = 'FreeLessons'

export const PokerSchoolFreeLessons: FunctionComponent<SchoolFreeLessonsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const { freeLessonsFilters, filteredFreeLessonsData, freeLessons } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
      setIsLoading(false)
    })()
    return () => store.PokerSchoolStore.Courses.resetFreeLessons()
  }, [])

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
    setRefreshing(false)
  }

  const getDataFilter = (selectedFilter) => {
    store.PokerSchoolStore.Courses.getFilteredFreeLessons(selectedFilter)
  }

  const lessonNavigationHandler = (lessonId, lessonList) => {
    store.PokerSchoolStore.Courses.updateActiveList(lessonList, 'chapter')
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolFreeLessons', id: lessonId })
  }

  const listEmptyComponent = () => (
      <GenericErrorLottie
        detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
        lottieSource={images['image_no_results']}
        isLottie={false}
        isImage={true}
      />)

  const renderItem = ({ item }) => {
    const audienceGameType = `${item.audience} ${'|'} ${item.gameType.toLowerCase() === 'holdem' ? translate(`pokerSchoolStatic.texasHoldem`) : item.gameType}`
    return (
        <PokerSchoolLessonCard source={item.thumbnail}
          lessonTitle={item.title}
          lessonNumber={audienceGameType}
          duration={item.duration} key={item.lessonId}
          onPress={() => lessonNavigationHandler(item.id, freeLessons)
          }
        />
    )
  }

  return (
      <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
        <ScreenHeader containerStyle={styles.HeaderContainer}
          titleColor={colors.palette.black}
          backButtonColor={colors.palette.black}
          title={translate(`pokerSchoolStatic.allFreeLessons`)}
          backgroundColor={colors.palette.white}
          barStyle={'dark-content'}
        />
        {freeLessonsFilters.length > 0 &&
        <FilterButtonsMultiple filters={freeLessonsFilters} style={styles.Filter} setDataFilter={getDataFilter} reloading={refreshing}/>}
        {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View>
          : <FlatList
            keyExtractor={(item, index) => String(index)}
            data={filteredFreeLessonsData}
            renderItem={renderItem}
            contentContainerStyle={styles.ScrollContainer}
            showsHorizontalScrollIndicator={false}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ListEmptyComponent={listEmptyComponent}
          />}
      </CustomSafeAreaView>
  )
},
)
