import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import {
  Alert,
  Animated,
  InteractionManager,
  TouchableOpacity,
  View,
  BackHandler,
  Text,
  Image,
  ScrollView,
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  Button,
  CardView,
  Carousel,
  CustomImage,
  CustomImageBackground, CustomSafeAreaView,
  HeaderAddCashButton,
  IconHeader, LoadProgress,
  Pagination,
  ScreenHeader,
} from '@components'
import { AppHaptics, Device, initBranch, trackScreenView, CustomSvg, images } from '@utils'
import { colors, fonts, Icon } from '@theme'

import { FilterButtons } from '../../components/filter-buttons/filter-buttons'
import { LessonCard } from '../../components/lesson-card/lesson-card'
import { styles } from './school-free-lessons.style'
import { PromotionalCard } from '../../components/promotional-card/promotional-card'
import { useStores } from '@models'

export interface SchoolFreeLessonsProps {
}

const screenId = 'FreeLessons'

const IMAGE_MAX_WIDTH = 500
// const promotionalData = [
//   {
//     id: 1,
//     promotionalTitle: 'Play Cash Games',
//     promotionalSubTitle: 'Instant money withdrawal',
//     buttonBackgroundColor: colors.palette.grey41,
//     backgroundImage3x: './assets/cash-games.png',
//   },
//   {
//     id: 2,
//     promotionalTitle: 'Play Freerolls',
//     promotionalSubTitle: 'Instant money withdrawal',
//     buttonBackgroundColor: colors.palette.brownB1,
//     backgroundImage3x: './assets/cash-games.png',
//   },
//   {
//     id: 3,
//     promotionalTitle: 'Play Featured Tournament',
//     promotionalSubTitle: 'Instant money withdrawal',
//     buttonBackgroundColor: colors.palette.brownAD7,
//     backgroundImage3x: './assets/cash-games.png',
//   },
// ]
export const SchoolFreeLessons: FunctionComponent<SchoolFreeLessonsProps> = observer(props => {
  const [showMoreButton, setShowMoreButton] = useState(false)
  const [textShown, setTextShown] = useState(false) // To show ur remaining Text
  const [numLines, setNumLines] = useState(undefined)
  const [isLoading, setIsLoading] = useState(true)
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const store = useStores()
  const {
    fetchFreeLessons,
    freeLessons,
    filtersFreeLessons,
    getFilterFreeLessons,
    filteredFreeLessonsData,
  } = store.SchoolRootStore.SchoolCoursesStore
  const toggleTextShown = () => {
    setTextShown(!textShown)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchFreeLessons(screenId, [])
      setIsLoading(false)
    })()
  }, [])

  const onPress = () => {
    getFilterFreeLessons()
  }

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const navigation = useNavigation()

  useEffect(() => {
    setNumLines(textShown ? undefined : 3)
  }, [textShown])

  const onTextLayout = useCallback(
    (e) => {
      if (e.nativeEvent.lines.length > 3 && !textShown) {
        setShowMoreButton(true)
        setNumLines(3)
      }
    },
    [textShown],
  )

  const getDataFilter = (selectedFilter) => {
    getFilterFreeLessons(selectedFilter)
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

      {isLoading ? <LoadProgress />
        : <>
          <FilterButtons filters={filtersFreeLessons} style={styles.Filter} setDataFilter={getDataFilter} />
          <ScrollView style={styles.MH}>
            {filteredFreeLessonsData.map((item, index) => {
              return (
                <LessonCard source={{ uri: item.thumbnail }}
                  lessonTitle={item.title}
                  lessonNumber={item.audience}
                  duration={item.duration} key={item.lessonId}
                  onPress={() => navigation.navigate('SchoolLessonPlayer', {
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
