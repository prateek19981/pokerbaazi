import React, { FunctionComponent, useEffect, useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'

import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  FilterButtonsMultiple,
  PokerSchoolPromotionalCard,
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
  const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)

  const { freeLessonsFilters, filteredFreeLessonsData, freeLessons } = store.PokerSchoolStore.Courses

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
      setIsLoading(false)
    })()
  }, [])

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

  return (
    <CustomSafeAreaView style={styles.MainContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.allFreeLessons`)}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isLoading
        ? <LoadProgress />
        : filteredFreeLessonsData.length ? <>
          <FilterButtonsMultiple filters={freeLessonsFilters} style={styles.Filter} setDataFilter={getDataFilter} />
          <ScrollView style={styles.ScrollContainer}>
            {filteredFreeLessonsData.map((item) => {
              return (
                <PokerSchoolLessonCard source={item.thumbnail}
                  lessonTitle={item.title}
                  lessonNumber={item.audience}
                  duration={item.duration} key={item.lessonId}
                  onPress={() => lessonNavigationHandler(item.id, freeLessons)
                  }
                />
              )
            })}
            {/* {homeScreenBanners.length */}
            {/*  ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={() => Alert.alert('To be discuss')} /> : null} */}
          </ScrollView>
        </> : <View style={styles.EmptyStateMessage}>
          {listEmptyComponent()}
        </View>
      }
    </CustomSafeAreaView>
  )
},
)
