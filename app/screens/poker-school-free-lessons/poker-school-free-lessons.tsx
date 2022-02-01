import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  PokerSchoolLessonCard,
  SwipeModal,
  CheckBox, GenericErrorLottie,
} from '@components'
import { Device, images, randomNumberGenerator, trackEventCleverTap } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-free-lessons.style'
import { translate } from '@translate'
import { FilterButtons } from './filter-buttons/filter-buttons'

export interface SchoolFreeLessonsProps {}

const screenId = 'FreeLessons'

export const PokerSchoolFreeLessons: FunctionComponent<SchoolFreeLessonsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [appliedFilter, setAppliedFilter] = useState({})
  const [isType, setIsType] = useState('')
  const [isSelected, setIsSelection] = useState({})
  const randomNumberRef = useRef(randomNumberGenerator())
  const backdropPressed = useRef<boolean>(false)

  const { freeLessons } = store.PokerSchoolStore.Courses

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
    setAppliedFilter({})
    setIsSelection({})
    await store.PokerSchoolStore.Courses.fetchFreeLessons(screenId, [])
    setRefreshing(false)
  }

  const lessonNavigationHandler = (lessonId, lessonList) => {
    store.PokerSchoolStore.Courses.updateActiveList(lessonList, 'chapter')
    navigation.navigate('PokerSchoolVideoPlayer', { goBackRoute: 'PokerSchoolFreeLessons', id: lessonId })
  }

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

  const onSelection = (index, data) => {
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
    ? freeLessons
    : freeLessons?.filter((item) => {
      for (const key in appliedFilter) {
        if (item[key] === undefined || item[key] !== appliedFilter[key])
          return false
      }
      return true
    })

  const listEmptyComponent = () =>
     <GenericErrorLottie
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      isLottie={false}
      isImage={true}
    />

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
    trackEventCleverTap(translate('trackingSchoolEventNames.languageChoice'),
      store.AuthStore.userNickname,
      store.AuthStore.userId,
      obj)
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
        {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true} /></View>
          : <>{freeLessons?.length > 0 &&
            <FilterButtons
              filterDetails={appliedFilter}
              filterAudience={appliedFilter['audience']}
              filterGame={appliedFilter['gameType']}
              filterLanguage={appliedFilter['language']}
              removeFilter={onRemoveFilter}
              onPress={(title) => {
                setIsVisible(true)
                setIsType(title)
              }} />}
            <FlatList
              keyExtractor={(item, index) => String(index)}
              data={renderData()}
              renderItem={renderItem}
              contentContainerStyle={styles.ScrollContainer}
              showsHorizontalScrollIndicator={false}
              refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
              ListEmptyComponent={listEmptyComponent}
            /></>}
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
          <View style={styles.Container}>
            <View style={styles.FilterHeaderContainer}>
              <Text style={styles.FilterModalHeader}>Select {isType}</Text>
              <Text style={styles.FilterDoneText}
                onPress={onDonePress}
              >Done</Text>
            </View>
            {[...new Map(freeLessons.map(item =>
              [item[isType], item])).values()].map((item, index) => {
              return <CheckBox key={index}
                checkedIcon={<Icon name={'tick-icon'} size={20} color={colors.palette.green22} />}
                uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={colors.palette.black} />}
                selection={isSelected[isType] === item[isType]}
                checked={isSelected[isType] === item[isType]}
                title={item[isType]}
                onPress={() => onSelection({ [isType]: item[isType] }, item)}
                iconRight={true}
                containerStyle={styles.FilterModalOptionContainer}
                wrapperStyle={styles.FilterModalWrapper}
              />
            })}
          </View>
        </SwipeModal>
      </CustomSafeAreaView>
  )
},
)
