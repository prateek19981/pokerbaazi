import React, { useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CheckBox, CustomText, CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, Icon, LoadProgress, PokerSchoolCourseCard, ScreenHeader, StatusBar, SwipeModal } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { images, randomNumberGenerator, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { FilterButtons } from './filter-buttons/filter-buttons'
import { styles } from './poker-school-courses.style'

export interface SchoolCoursesProps {
  route: {
    params: {
      type: string
    }
  }
}

export const PokerSchoolCourses = observer(({ route }: SchoolCoursesProps) => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const type = route.params?.type
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [appliedFilter, setAppliedFilter] = useState({})
  const [isType, setIsType] = useState('')
  const [isSelected, setIsSelection] = useState({})
  const randomNumberRef = useRef(randomNumberGenerator())
  const { courses } = store.PokerSchoolStore.Courses
  const backdropPressed = useRef<boolean>(false)

  useEffect(() => {
    if (isFocused && courses?.length === 0) {
      (async () => {
        setIsLoading(true)
        await store.PokerSchoolStore.Courses.fetchCoursesList()
        setIsLoading(false)
      })()
    }
    return () => {
      navigation.setParams({ type: null })
      setAppliedFilter({})
      setIsSelection({})
      setIsVisible(false)
    }
  }, [isFocused])

  useEffect(() => {
    if (type) {
      setAppliedFilter({ type })
    }
  }, [type])

  const onPressCourseCard = (item) => navigation.navigate('PokerSchoolIndividualCourse', { courseId: item.courseId })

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
    setAppliedFilter({})
    setIsSelection({})
    await store.PokerSchoolStore.Courses.fetchCoursesList()
    setRefreshing(false)
  }

  const renderItem = ({ item }) => {
    return <PokerSchoolCourseCard
      source={item.thumbnail}
      onPress={() => onPressCourseCard(item)}
      courseTitle={item.name}
      quizCount={item.quizCount}
      videoCount={item.videoCount} />
  }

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

  const renderData = () => Object.keys(appliedFilter).length === 0
    ? courses
    : courses.filter((item) => {
      for (const key in appliedFilter) {
        if (item[key] === undefined || item[key] !== appliedFilter[key])
          return false
      }
      return true
    })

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
    trackEventCleverTap(TRACK_EVENTS.POKER_SCHOOL_LANGUAGE_CHOICE, store.AuthStore, obj)
  }

  const getRightComponent = () => (
    <CustomTouchableOpacity style={styles.HeaderRightComponentContainer} onPress={() => navigation.navigate('Cashier')}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
    </CustomTouchableOpacity>
  )

  const listArray = [...new Map(courses?.map(item =>
    [item[isType], item])).values()]
  return (
    <View style={styles.MainContainer}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        avatarImage={store.AuthStore.avatarImage}
        activeAvatar= {store.AuthStore.activeAvatar}
        avatarExternalImage={store.AuthStore.avatarExternalImage}
        showUsername={false}
        leftContainerStyle={styles.LeftContainerLarge}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
          {courses.length > 0 &&
          <FilterButtons
            filterDetails={appliedFilter}
            filterAudience={appliedFilter['type']}
            filterLanguage={appliedFilter['language']}
            removeFilter={onRemoveFilter}
            onPress={(title) => {
              setIsVisible(true)
              setIsType(title)
            }} />}
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
        : <>
          <FlatList
          keyExtractor={item => item.courseId}
          data={renderData()}
          renderItem={renderItem}
          contentContainerStyle={styles.DataContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={listEmptyComponent}
        /></>}
      <SwipeModal
        tag={'PokerSchoolCourses'}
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
            <CustomText style={styles.FilterModalHeader}>Select {isType}</CustomText>
            <CustomText style={styles.FilterDoneText} onPress={onDonePress}>Done</CustomText>
          </View>
          {listArray.map((item, index) => {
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
          },)}
        </View>
      </SwipeModal>
    </View>
  )
})
