import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, RefreshControl, Text, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader,
  PokerSchoolQuizCard,
  CheckBox,
  SwipeModal,
  CustomSafeAreaView,
} from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { Device, images, trackPokerSchoolEvent, randomNumberGenerator, TRACK_EVENTS } from '@utils'

import { styles } from './poker-school-free-quizzes.style'
import { SchoolQuizVideoFinalStatus } from '@constants'
import { FilterButtons } from './filter-buttons/filter-buttons'

const screenId = 'PokerSchoolFreeQuizzes'

export interface PokerSchoolFreeQuizzesProps {}

export const PokerSchoolFreeQuizzes: FunctionComponent<PokerSchoolFreeQuizzesProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { freeQuizzes, userQuizzesResponses } = store.PokerSchoolStore.Quiz
  // const { homeScreenBanners } = store.PokerSchoolStore.Home
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [appliedFilter, setAppliedFilter] = useState({})
  const [isType, setIsType] = useState('')
  const [isSelected, setIsSelection] = useState({})
  const randomNumberRef = useRef(randomNumberGenerator())
  const backdropPressed = useRef<boolean>(false)

  const fetchData = async () => {
    await store.PokerSchoolStore.Quiz.fetchFreeQuizzes(screenId)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchData()
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    setRefreshing(true)
    setAppliedFilter({})
    setIsSelection({})
    await fetchData()
    setRefreshing(false)
  }

  const quizNavigationHandler = (quizId, quizList) => {
    trackPokerSchoolEvent(TRACK_EVENTS.QUIZ_CLICKED, store.AuthStore, { quiz_id: quizId, quiz_source: 'PokerSchoolFreeQuizzes' })
    store.PokerSchoolStore.Courses.updateActiveList(quizList, 'freeQuiz')
    if (userQuizzesResponses[quizId]?.status === SchoolQuizVideoFinalStatus.COMPLETED) {
      navigation.navigate('PokerSchoolScores', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
    } else {
      navigation.navigate('PokerSchoolQuestionnaire', { goBackRoute: 'PokerSchoolFreeQuizzes', quizId })
    }
  }
  //
  // const appBannerHandler = () => {
  //   Alert.alert('To be discussed')
  // }

  const onSelection = (index) => {
    setIsSelection({ ...isSelected, ...index })
  }

  const onRemoveFilter = (type) => {
    const tempAppliedFilter = appliedFilter
    delete tempAppliedFilter[type]
    const tempIsSelected = isSelected
    delete tempIsSelected[type]
    setAppliedFilter({ ...tempAppliedFilter })
    setIsSelection({ ...tempIsSelected })
  }

  const renderItem = ({ item }) => {
    return (
      <PokerSchoolQuizCard
        containerStyle={styles.Tile}
        title={item.quizTitle}
        question={item.questionCount}
        quizStatus={store.PokerSchoolStore.Quiz.getQuizStatus(item.quizId)}
        key={item.quizId}
        onPress={() => quizNavigationHandler(item.quizId, freeQuizzes)}
      />
    )
  }

  const renderData = () => Object.keys(appliedFilter).length === 0
    ? freeQuizzes
    : freeQuizzes.filter((item) => {
      for (const key in appliedFilter) {
        if (item[key] === undefined || item[key] !== appliedFilter[key])
          return false
      }
      return true
    })

  const listEmptyComponent = () => {
    return <GenericErrorLottie
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      isLottie={false}
      isImage={true}
    />
  }

  const onHide = () => {
    setIsVisible(false)
    if (Object.keys(appliedFilter).length === 0 && !backdropPressed.current) {
      setIsSelection({})
    } else if (!backdropPressed.current) {
      setIsSelection({ ...appliedFilter })
    }
  }

  const onModalHide = () => {
    backdropPressed.current = false
    onHide()
  }

  const onBackDropPress = () => {
    backdropPressed.current = true
    onHide()
  }

  const onDonePress = () => {
    setIsVisible(false)
    setAppliedFilter({ ...isSelected })
    const obj = {}
    for (const [key, value] of Object.entries(isSelected)) {
      if (key === 'language') {
        obj[key] = value
      }
    }
    trackPokerSchoolEvent(TRACK_EVENTS.POKER_SCHOOL_LANGUAGE_CHOICE, store.AuthStore, obj)
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.allPracticeQuizzes`)}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
        : <>{freeQuizzes?.length > 0 &&
          <FilterButtons
            filterDetails={appliedFilter}
            filterLanguage={appliedFilter['language']}
            removeFilter={onRemoveFilter}
            onPress={(title) => {
              setIsVisible(true)
              setIsType(title)
            }} />}<FlatList
        keyExtractor={(item, index) => String(index)}
        data={renderData()}
        renderItem={renderItem}
        contentContainerStyle={styles.ScrollContainer}
        showsHorizontalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={listEmptyComponent}
      /></>}
      {/* {homeScreenBanners.length ? <PokerSchoolPromotionalCard containerStyle={styles.PromotionalCard} data={homeScreenBanners} onPress={appBannerHandler}/> : null} */}
      <SwipeModal
        isVisible={isVisible}
        onBackdropPress={onBackDropPress}
        slideDirection={'bottom'}
        onModalHide={onModalHide}
        animationOffset={-500}
        showHeader={false}
        containerStyle={styles.FilterModalContainer}
        modalStyle={styles.FilterModalStyle}
      >
        <View style={styles.ModalContainer}>
          <View style={styles.FilterHeaderContainer}>
            <Text style={styles.FilterModalHeader}>Select {isType}</Text>
            <Text style={styles.FilterDoneText}
              onPress={onDonePress}
            >Done</Text>
          </View>
          {[...new Map(freeQuizzes?.map(item =>
            [item[isType], item])).values()].map((item, index) => {
            return <CheckBox key={index}
              checkedIcon={<Icon name={'tick-icon'} size={20} color={colors.palette.green22} />}
              uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={colors.palette.black} />}
              selection={isSelected[isType] === item[isType]}
              checked={isSelected[isType] === item[isType]}
              title={item[isType]}
              onPress={() => onSelection({ [isType]: item[isType] })}
              iconRight={true}
              containerStyle={styles.FilterModalOptionContainer}
              wrapperStyle={styles.FilterModalWrapper}
            />
          })}
        </View>
      </SwipeModal>
    </CustomSafeAreaView>
  )
})
