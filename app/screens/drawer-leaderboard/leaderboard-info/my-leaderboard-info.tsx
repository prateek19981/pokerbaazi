import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, ImageBackground, TextStyle, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomPicker,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LoadProgress,
  RNDateTimePickerModal,
  ScreenHeader,
  SwipeModal,
} from '@components'
import { DATE_FORMAT, Device, checkIsAfter, checkIsBefore, formatDate, getMillis, images } from '@utils'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE, LEADERBOARD_INFO_COLOR_CONFIG, STAKES_IMAGE_BACKGROUND, MY_LEADERBOARD_LOADER_COLORS } from '@constants'

import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'
import { UserList } from './components/user-list/user-list'
import { UserRank } from './components/user-rank/user-rank'
import { FloatingRedirection } from '../components/floating-redirection'

import { makeStyles } from './leaderboard-info-v2-styles'
import DateContainer from './components/date-container/date-container'
import Arrow from '../assets/gradient-arrow.svg'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { getLeaderboardDetails } from '../components/my-leaderboard-list-item'
import { Loader } from '../components/loader/loader'

const MAX_SCROLL_ITEMS = 20

interface FieldProps {
  label: string
  value: string
}

const Field = memo((props: FieldProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { label = '', value = '' } = props
  return (
    <View style={styles.infoTextView}>
      <CustomText style={styles.ModalLabel}>{label}</CustomText>
      <CustomText style={styles.ModalValue}>{value}</CustomText>
    </View>
  )
})

export interface LeaderboardInfoProps {
  route?: {
    params?: {
      gameType: string
      promotionType: string
      selectedPromotionIndex?: number
      groupId: string
      startingIn: string
      isIntervalActive: boolean
      leaderBoardFinished: boolean
      isAfterStartTime: boolean
      overrideParams?: any
      title?: string
      desc?: string
      leaderboardId?: string
      goBackRoute?: string
      stakesGroup?: string
    }
  }
}
export interface AnimatedInfoProps {
  containerStyle: ViewStyle[]
  textStyle: TextStyle
  openInfoModal: () => void
  text: string
  animated?: boolean
  backgroundColor: string
}

const AnimatedInfo = React.memo(({ containerStyle, textStyle, backgroundColor, openInfoModal, text, animated = false }: AnimatedInfoProps) => {
  const width = useSharedValue(0)

  const animatedView = useAnimatedStyle(() => {
    return {
      width: width.value,
      position: 'absolute',
      left: 0,
      paddingLeft: 24,
      height: 24,
      borderRadius: 12,
      paddingVertical: 3,
      zIndex: -1,
      backgroundColor
    }
  })

  useEffect(() => {
    if (animated) {
      width.value = withDelay(500, withTiming(300, {}, () => {
        width.value = withDelay(3000, withTiming(0, { duration: 200 }))
      }))
    }
    return () => animated && cancelAnimation(width)
  }, [])

  if (animated) {
    return <CustomTouchableOpacity
    style={containerStyle}
    onPress={openInfoModal}
  >
    <View style={containerStyle}>
      {/* <Animated.Text numberOfLines={1} style={animated ? styling : textStyle}>{text}</Animated.Text> */}
      <Icon name="info-icon-big" color={colors.text} size={12} />
      <Animated.View style={animatedView}>
        <CustomText numberOfLines={1} style={textStyle}>{text}</CustomText>
      </Animated.View>
    </View>
  </CustomTouchableOpacity>
  }
  return <CustomTouchableOpacity
  style={containerStyle}
  onPress={openInfoModal}
>
  <Icon name="info-icon-big" color={colors.text} size={12} />
</CustomTouchableOpacity>
})

export const LeaderboardInfo: React.FunctionComponent<LeaderboardInfoProps> = observer((props) => {
  const { colors, isDark } = useTheme()

  const {
    gameFormat,
    gameType,
    promotionType,
    selectedPromotionIndex = 0,
    groupId,
    startingIn,
    isIntervalActive,
    leaderBoardFinished = false,
    isAfterStartTime,
    overrideParams,
    title,
    desc,
    stakesGroup,
    goBackRoute,
    leaderbordDate
  } = props?.route?.params || {}

  const styles = makeStyles(colors, isDark, stakesGroup)

  const navigation = useNavigation()
  const store = useStores()

  const { getLeaderboardTimePicker, cashLeaderboardData, filteredLeaderboards, filteredCashLeaderBoard, leaderboardUserList, currentUser, updateDate, updateNote, info, lastFilter, isPodium, howItWorks } =
    store.LeaderboardStore

  const flatListRef = useRef<FlatList>()
  const infoRef = useRef(null)

  const selectedCashPromotion = cashLeaderboardData.length > 0 ? cashLeaderboardData[selectedPromotionIndex] : {}

  const [floatView, setFloatView] = useState(true)
  const [date, setDate] = useState(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD) || '')
  const [show, setShow] = useState(false)
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const [datePickerType, setDatePickerType] = useState('')
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setLoading] = useState(true)
  const [timePickerItems, setTimePickerItems] = useState([])
  const selectedTimeLabel = useRef('')
  const prevPickerIndex = useRef(0)

  const leaderboardTypeDetails = useMemo(
    () => {
      if (promotionType === 'myLeaderboard') {
        return store.LeaderboardStore.getMyLeaderboardTypeDetails(props.route.params) || {}
      } else {
        return store.LeaderboardStore.getLeaderboardTypeDetails(gameType, selectedPromotionIndex, groupId) || {}
      }
    },
    [groupId],
  )

  // const isLeaderboardActive = leaderboardTypeDetails.isActive || isIntervalActive
  const isLeaderboardActive = leaderboardTypeDetails.isActive
  // const isLeaderboardActive = isIntervalActive
  const minimumDate = new Date(`${leaderboardTypeDetails?.startDate}`)
  const maximumDate =
    new Date(`${leaderboardTypeDetails?.endDate}`) > new Date() ? new Date() : new Date(`${leaderboardTypeDetails?.endDate}`)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, { disableAnimation: true })
    }
    navigation.goBack()
  }

  const onUserPress = (userData) => {
    navigation.navigate('LeaderboardUserModal', { userData, gameType, promotionType, leaderboardTypeDetails, isPodium })
  }

  useEffect(() => {
    if (gameType === 'cash') {
      const timerItems = getLeaderboardTimePicker(stakesGroup, gameFormat)
      setTimePickerItems(timerItems)
    }
  }, [])

  const getSelectedTime = () => {
    // const time = leaderboardTypeDetails?.intervals?.[lastFilter.index || 0]?.startTime
    const time = leaderboardTypeDetails?.startTime
    const index = timePickerItems.findIndex(item => item.value === time)
    // const index = Math.floor(parseInt(time?.substring(0, 2)) / 2)
    return { index, time }
  }

  useEffect(() => {
    if (timePickerItems.length) {
      const selectedTime = getSelectedTime()
      setSelectedTime(selectedTime?.time || null)

      prevPickerIndex.current = selectedTime?.index || 0
      setSelectedIndexPicker(selectedTime?.index || 0)
      selectedTimeLabel.current = timePickerItems[selectedTime?.index]?.label
    }
  }, [timePickerItems.length])

  const refreshUserList = useRef(async (gameType, groupId, filter, overrideParams?) => {
    setLoading(true)
    if (promotionType === 'myLeaderboard') {
      await store.LeaderboardStore.fetchMyLeaderboardUserLists(filter, groupId)
    } else {
      await store.LeaderboardStore.fetchLeaderboardUserLists(gameType, selectedPromotionIndex, groupId, filter, overrideParams)
    }
    setLoading(false)
  }).current

  const onModalHide = () => {
    infoRef.current?.hide()
  }

  const showDatePicker = () => {
    setDatePickerVisibility(true)
  }
  const hideDatePicker = () => {
    setDatePickerVisibility(false)
  }

  const onChange = (date) => {
    const dateSliced = date.toISOString()?.slice(0, 10) || ''
    setDate(dateSliced)
  }

  const filterTypeDate = () => {
    const filterType = leaderboardTypeDetails?.filterType
    setDatePickerType(filterType)
    switch (filterType) {
      case 'custom':
        setShow(true)
        break
      case 'date_time':
        // setShow(true)
        showDatePicker()
        break
      case 'date':
        showDatePicker()
    }
  }

  const onTimePress = () => {
    if (checkIsAfter(date, formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))) {
      return
    }
    setShow(true)
  }

  const openInfoModal = useRef(() => {
    infoRef.current?.show()
  }).current

  const getRightComponent = () =>
    howItWorks ? (
      <CustomTouchableOpacity
        onPress={() => {
          navigation.navigate('SpecialSeriesLeaderboardDetails', {
            name: leaderboardTypeDetails?.name,
            description: howItWorks,
            title: 'How it Works?',
          })
        }}
      >
        <Icon name="header-question" color={colors.palette.white} size={24} />
      </CustomTouchableOpacity>
    ) : null

  const scrollToIndex = (index: number) => {
    const maxScroll = Math.floor(index / MAX_SCROLL_ITEMS) + 1
    for (let i = 1; i <= maxScroll; i++) {
      if (i === maxScroll) {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index })
        }, i * 200)
      } else {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index: i * MAX_SCROLL_ITEMS })
        }, i * 200)
      }
    }
  }

  // Works for both custom and date_time
  // onChange of date time picker not working for android
  // passing date and time directly to this function
  // const selectionDone = (itemIndex, selectedDate = null, _selectedTime = null) => {
  //   (async () => {
  //     let time = (_selectedTime || selectedTime) ?? leaderboardTypeDetails?.intervals[0]?.startTime
  //     let _date = selectedDate || date

  //     if (!time) {
  //       time = timePickerItems[0].value
  //       setSelectedTime(time)
  //     }
  //     if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
  //       _date = leaderboardTypeDetails?.startDate
  //       setDate(_date)
  //     }
  //     refreshUserList(gameType, groupId, { index: itemIndex, date: _date, time })
  //   })()
  //   setShow(false)
  // }

  const selectionDone = (itemIndex, selectedDate = null, _selectedTime = null) => {
    (async () => {
      let time = (_selectedTime || selectedTime) ?? leaderboardTypeDetails?.intervals[0]?.startTime
      let _date = selectedDate || date

      if (!time) {
        time = timePickerItems[0].value
        setSelectedTime(time)
      }
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      const { endTime } = leaderboardTypeDetails
      const dateSliced = formatDate(new Date(), `${DATE_FORMAT.YYYY_MM_DD} ${DATE_FORMAT.HH_mm_ss}`) || ''
      const isLeaderboardFinished = checkIsBefore(`${selectedDate} ${endTime}`, `${dateSliced}`)
      const leaderboardNotStarted = checkIsAfter(`${selectedDate} ${time}`, `${dateSliced}`)

      if (isLeaderboardFinished) {
        leaderboardTypeDetails.isActive = false
        navigation.setParams({ isIntervalActive: false, leaderBoardFinished: true, startingIn: 'Finished' } as never)
      } else if (leaderboardNotStarted) {
        leaderboardTypeDetails.isActive = false
        navigation.setParams({ isIntervalActive: false, leaderBoardFinished: false, startingIn: 'not started' } as never)
      } else {
        leaderboardTypeDetails.isActive = true
        navigation.setParams({ isIntervalActive: true, leaderBoardFinished: false, startingIn: 'Active Now' } as never)
      }
      // if (_date !== new Date().toISOString()?.slice(0, 10)) { // selected previous date
      //   leaderboardTypeDetails.isActive = false
      //   navigation.setParams({ isIntervalActive: false, leaderBoardFinished: true, startingIn: 'Finished' } as never)
      // } else { // selected current date
      //   leaderboardTypeDetails.isActive = true
      //   navigation.setParams({ isIntervalActive: true, leaderBoardFinished: false, startingIn: 'Active Now' } as never)
      // }
      refreshUserList(gameType, groupId, { index: itemIndex, date: _date, time })
    })()
    setShow(false)
  }

  const onTimeSelection = (index) => {
    const board = filteredLeaderboards.find(element => element.startTime === timePickerItems[index]?.value && element.stakesGroup === stakesGroup && element.gameType === gameFormat)
    // if things break search in all the leaderboards
    // let board = null
    // if (selectedCashPromotion?.leaderboardGroup) {
    //   board = selectedCashPromotion?.leaderboardGroup?.find(element => element.startTime === timePickerItems[index]?.value && element.stakesGroup === stakesGroup && element.gameType === gameFormat)
    // }
    if (!board) return
    const {
      text,
      isIntervalActive = false,
      finished = false,
      isAfterStartTime,
    } = getLeaderboardDetails(board, isDark)

    // const dateSliced = formatDate(new Date(), `${DATE_FORMAT.YYYY_MM_DD} ${DATE_FORMAT.HH_mm_ss}`) || ''
    // const isLeaderboardFinished = checkIsBefore(`${date} ${board?.endTime}`, `${dateSliced}`)

    // if (isLeaderboardFinished) {
    //   leaderboardTypeDetails.isActive = false
    //   navigation.setParams({ isIntervalActive: false, leaderBoardFinished: true, startingIn: 'Finished' } as never)
    // } else {
    //   navigation.setParams({ groupId: board?.id, startingIn: text, isIntervalActive, leaderBoardFinished: finished, isAfterStartTime } as never)
    // }
    navigation.setParams({ groupId: board?.id, startingIn: text, isIntervalActive, leaderBoardFinished: finished, isAfterStartTime } as never)
    refreshUserList(gameType, board.id, { index, date, time: timePickerItems[index].value })
    setShow(false)
  }

  const selectionDoneDateOnly = (selectedDate) => {
    (async () => {
      let _date = selectedDate
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      if (_date !== new Date().toISOString()?.slice(0, 10)) {
        leaderboardTypeDetails.isActive = false
        navigation.setParams({ isIntervalActive: false, leaderBoardFinished: true, startingIn: 'Finished' } as never)
      } else {
        leaderboardTypeDetails.isActive = true
        navigation.setParams({ isIntervalActive: true, leaderBoardFinished: false, startingIn: 'Active Now' } as never)
      }
      refreshUserList(gameType, groupId, { date: _date })
    })()
    setShow(false)
  }

  const onDateConfirm = (date) => {
    hideDatePicker()
    const dateSliced = formatDate(date, DATE_FORMAT.YYYY_MM_DD) || ''
    setDate(dateSliced)
    if (leaderboardTypeDetails?.filterType === 'date_time') {
      leaderboardTypeDetails?.intervals.length > 1 ? setShow(true) : selectionDone(0, dateSliced)
    } else {
      selectionDoneDateOnly(dateSliced)
    }
  }

  const dateFormat = () => {
    if (desc) return desc
    // let { startTime, endTime } = leaderboardTypeDetails?.intervals?.[lastFilter.index || 0] || {}
    // let { startTime, endTime } = lastFilter?.index >= 0 ? timePickerItems[lastFilter?.index || 0] : leaderboardTypeDetails?.intervals?.[lastFilter?.index || 0] || {}
    let { startTime = '', endTime = '' } = leaderboardTypeDetails

    switch (leaderboardTypeDetails?.filterType) {
      case 'custom':
        return (
          // leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name ||
          // formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A)
          [leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name || formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A), '']
        )
      case 'date_time':
        startTime = formatDate(startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        endTime = formatDate(endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        // return `${formatDate(lastFilter.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH)} (${startTime} to ${endTime})`
        // return [formatDate(lastFilter.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH), `${startTime} to ${endTime}`]
        // return [formatDate(lastFilter.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH), timePickerItems[prevPickerIndex.current]?.label || `${startTime} to ${endTime}`]
        return [formatDate(lastFilter.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH), `${startTime} to ${endTime}`]

      case 'date':
        // return formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_DASH)
        startTime = formatDate(startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        endTime = formatDate(endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        return [formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_DASH), timePickerItems[prevPickerIndex.current]?.label || `${startTime} to ${endTime}`]
    }
    return [formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A), '']
  }

  const lastUpdate = () => {
    return formatDate(updateDate, DATE_FORMAT.hh_mm_A_PIPE_DD_MM_YYYY_DASH)
  }

  const onPreviousPress = () => {
    let dateAvailable = false
    if (['date', 'date_time'].includes(leaderboardTypeDetails?.filterType)) {
      const newFilterDate = new Date(lastFilter.date)
      newFilterDate.setDate(newFilterDate.getDate() - 1)
      if (newFilterDate >= minimumDate) {
        dateAvailable = true
        onDateConfirm(newFilterDate)
      }
    }

    if (!dateAvailable) {
      store.ToasterStore.showDialog(
        {
          status: DIALOG_STATE.UPDATED,
          header: 'Not Available',
          message: 'Previous leaderboard data not available',
        },
        { translate: false },
      )
    }
  }

  const onNextPress = () => {
    let dateAvailable = false
    if (['date', 'date_time'].includes(leaderboardTypeDetails?.filterType)) {
      const newFilterDate = new Date(lastFilter.date)
      newFilterDate.setDate(newFilterDate.getDate() + 1)
      if (newFilterDate <= maximumDate) {
        dateAvailable = true
        onDateConfirm(newFilterDate)
      }
    }

    if (!dateAvailable) {
      store.ToasterStore.showDialog(
        {
          status: DIALOG_STATE.UPDATED,
          header: 'Not Available',
          message: 'Next leaderboard data not available',
        },
        { translate: false },
      )
    }
  }

  const filterHeaderText = useMemo(() => {
    const filterType = leaderboardTypeDetails?.filterType
    let msgTitle = ''
    switch (filterType) {
      case 'custom':
        msgTitle = 'SELECT DIFFERENT LEADERBOARD'
        break
      case 'date_time':
        msgTitle = 'SELECT DIFFERENT DATE'
        break
      case 'date':
        msgTitle = 'SELECT DIFFERENT DATE'
        break
    }
    if (filterType === 'custom' && leaderboardTypeDetails?.leaderboards?.length < 2) {
      msgTitle = ''
    }
    return msgTitle
  }, [leaderboardTypeDetails])

  useEffect(() => {
    (async () => {
      if (promotionType === 'myLeaderboard') {
        const filter: any = store.LeaderboardStore.myLeaderboardInitialFilter(props.route.params)
        if (leaderbordDate) filter.date = leaderbordDate
        refreshUserList(gameType, groupId, filter, overrideParams)
      } else {
        const filter: any = store.LeaderboardStore.initialFilter(
          gameType,
          selectedPromotionIndex,
          groupId,
          isAfterStartTime,
          isIntervalActive,
          leaderBoardFinished,
        )
        if (leaderbordDate) filter.date = leaderbordDate
        refreshUserList(gameType, groupId, filter, overrideParams)
      }
    })()

    return () => {
      store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  const marginTop = (leaderboardUserList?.length < 1 && gameType === 'cash') ? 100 : (isAfterStartTime && !!filterHeaderText) ? 70 : 0
  // const infoIconStyle = (leaderboardUserList?.length < 1 && gameType === 'cash') ? styles.InfoAndButtonsContainerMargin : (isAfterStartTime && !!filterHeaderText) ? { marginTop: 70 } : { marginTop: 0 }
  const infoIconStyle = { marginTop }
  return (
    <View style={styles.Container}>
      <ImageBackground source={images[STAKES_IMAGE_BACKGROUND[stakesGroup]?.winnerBackground]}>
      <ScreenHeader
        title={title || `${leaderboardTypeDetails?.name}`}
        rightComponent={getRightComponent()}
        onBackButtonPress={goBackRoute && onBackButtonPress}
        containerStyle={styles.HeaderContainer}
      />
      {(isAfterStartTime && !!filterHeaderText && !isLoading) ? <View style={styles.DateContainer}>
              <DateContainer gameType={gameType} stakesGroup={stakesGroup} date={dateFormat()[0]} time={dateFormat()[1]} onPress={promotionType !== 'myLeaderboard' ? filterTypeDate : null} onTimePress={promotionType !== 'myLeaderboard' ? onTimePress : null} />
            </View> : null
            }
      </ImageBackground>

      {isLoading ? (
        <Loader colors={MY_LEADERBOARD_LOADER_COLORS} />
      ) : (
        <>
          <View style={styles.ListHeaderContainer}>
            <UserList
              floatView={floatView}
              setFloatView={setFloatView}
              gameType={gameType}
              promotionType={promotionType}
              ref={flatListRef}
              isActive={isLeaderboardActive}
              leaderBoardFinished={leaderBoardFinished}
              startingIn={startingIn}
              leaderboardTypeDetails={leaderboardTypeDetails}
              selectedCashPromotion={selectedCashPromotion}
              stakesGroup={stakesGroup}
            />
            {floatView && currentUser.username && leaderboardUserList?.length > 0 ? (
              <CustomTouchableOpacity
                onPress={() => {
                  if (currentUser.rank) {
                    scrollToIndex(parseInt(currentUser.rank) - 4)
                    setFloatView(false)
                  } else if (currentUser.rank === null) {
                    onUserPress(currentUser)
                  }
                }}
                style={styles.floatView}
              >
                <UserRank
                  rank={currentUser.rank}
                  isPodium={false}
                  username={currentUser.username}
                  points={currentUser.points}
                  prize={currentUser.prize}
                  stakesGroup={stakesGroup}
                />
              </CustomTouchableOpacity>
            ) : null}
          </View>

          <View style={[styles.InfoAndButtonsContainer, infoIconStyle]}>
            {
              isAfterStartTime && (
                <AnimatedInfo
                  containerStyle={styles.LeaderboardUpdateView}
                  textStyle={styles.LeaderboardInfoText}
                  openInfoModal={openInfoModal}
                  text={gameType === 'cash' ? 'Leaderboards will be updated every 20 minutes' : 'Leaderboard updates 7AM every morning'}
                  animated={Device.OS === 'android'}
                  backgroundColor={LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.infoBack}
                />
              )
            }

         {isAfterStartTime && !!filterHeaderText && promotionType !== 'myLeaderboard' && <View style={styles.buttonsContainer}>
        <CustomTouchableOpacity onPress={onPreviousPress} style={styles.PreviousIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={onNextPress} style={styles.NextIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
      </View>
}

    </View>
          <RNDateTimePickerModal
            onChange={(event) => onChange(event)}
            customCancelButtonIOS={() => null}
            customHeaderIOS={() => null}
            pickerContainerStyleIOS={styles.DatePickerContainer}
            modalStyleIOS={styles.DatePickerModalStyle}
            isVisible={isDatePickerVisible}
            date={new Date(date)}
            mode="date" // always date because using custom time picker
            type={datePickerType} // custom property to check picker type date| datetime|time
            headerTextIOS={'Select a date for Leaderboard'}
            display={Device.isIOS ? 'inline' : 'default'}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            onConfirm={onDateConfirm}
            onCancel={hideDatePicker}
          />
          {show && Device.isIOS && (
            <>
              <CustomPicker
                items={timePickerItems || []}
                done={'Done'}
                prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
                isVisible={show}
                selectedValue={selectedTime}
                onValueChange={(value, itemIndex) => {
                  setSelectedTime(value)
                  // setSelectedTimeLabel(timePickerItems[itemIndex]?.label)
                  setSelectedIndexPicker(itemIndex)

                  // selectedTimeRef.current = value
                  selectedTimeLabel.current = timePickerItems[itemIndex]?.label
                  // prevPickerIndex.current = itemIndex
                }}
                showPickerText={true}
                onBackdropPress={() => setShow(false)}
                onPress={() => {
                  // selectionDone(selectedIndexPicker)
                  onTimeSelection(selectedIndexPicker)
                  prevPickerIndex.current = selectedIndexPicker
                }}
              />
            </>
          )}

          {show && Device.isAndroid && (
            <CustomPicker
              items={timePickerItems || []}
              prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Different Leaderboard' : 'Select Time'}
              isVisible={show}
              selectedValue={selectedTime}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
                onTimeSelection(itemIndex)
                prevPickerIndex.current = itemIndex
              }}
              onBackdropPress={() => setShow(false)}
              pickerStyles={styles.PickerStyle}
              promptStyles={styles.PromptStyle}
              pickerItemsStyle={styles.PickerItemStyle}
            />
          )}
          <SwipeModal
            tag={'LeaderboardInfo'}
            ref={infoRef}
            onBackdropPress={onModalHide}
            slideDirection={'top'}
            onModalHide={onModalHide}
            animationOffset={-500}
            showHeader={false}
          >
            <View>
              <View style={styles.ModalIcon}>
                <BlueInfoIcon height={76} width={76} />
              </View>
              <View style={styles.ModalInfoContainer}>
                <View style={styles.ModalInfoInnerContainer}>
                  <CustomText style={styles.ModalHeading}>{leaderboardTypeDetails?.name}</CustomText>

                  {!!info && <Field label={'Note'} value={info} />}
                  {!!updateNote && <Field label={'Update Note'} value={updateNote} />}
                  {!!updateDate && <Field label={'Last Updated'} value={lastUpdate()} />}
                  {dateFormat() && <Field label={'Showing Leaderboard'} value={dateFormat()[0] + ' ' + dateFormat()[1]} />}

                  <View style={styles.ModalFD}>
                    <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onModalHide}>
                      <CustomText style={styles.OkText}>OKAY</CustomText>
                    </CustomTouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </SwipeModal>
        </>
      )}
      {!isLoading && <FloatingRedirection type={gameType === 'cash' ? 'cash' : 'tournament'} goBackRoute={'Leaderboards'} isBottomTab={true} animated={Device.OS === 'android' || gameType === 'tournament'}/>}
    </View>
  )
})
