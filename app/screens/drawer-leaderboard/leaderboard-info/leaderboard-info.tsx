import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ImageBackground, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomPicker, CustomText, CustomTouchableOpacity, Icon, RNDateTimePickerModal, ScreenHeader, SwipeModal } from '@components'
import {
  DIALOG_STATE,
  LEADERBOARD_INFO_COLOR_CONFIG,
  STAKES_IMAGE_BACKGROUND,
  MY_LEADERBOARD_LOADER_COLORS,
  LeaderboardGameType
} from '@constants'
import { DATE_FORMAT, Device, checkIsAfter, checkIsBefore, formatDate, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { UserList } from './components/user-list/user-list'
import { UserRank } from './components/user-rank/user-rank'
import { FloatingRedirection, LeaderboardDateContainer, Loader } from '../leaderboard-components'
import { getLeaderboardDetails } from '../leaderboard-components/leaderboard-list-item'
import { AnimatedInfo } from './components/animated-info/animated-info'

import Arrow from '../assets/gradient-arrow.svg'
import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'

import { makeStyles } from './leaderboard-info.styles'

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
      title?: string
      desc?: string
      leaderboardId?: string
      goBackRoute?: string
      stakesGroup?: string
      gameFormat?: string
      leaderboardDate?: string
      leaderboardTime?: string
      calledFromTxnScreen?: boolean
      promotionInfo?: string
      promotionUrls?: string
      promotionName?: string
      floatingNavigation?: string
    }
  }
}

export const LeaderboardInfo: React.FunctionComponent<LeaderboardInfoProps> = observer((props) => {
  const { colors, isDark } = useTheme()

  const {
    leaderboardId,
    gameFormat,
    gameType,
    promotionType,
    selectedPromotionIndex = 0,
    groupId,
    startingIn,
    isIntervalActive,
    leaderBoardFinished = false,
    isAfterStartTime,
    title,
    stakesGroup,
    goBackRoute,
    leaderboardDate,
    leaderboardTime,
    calledFromTxnScreen = false,
    promotionInfo = '',
    promotionUrls = '',
    promotionName = '',
    floatingNavigation = ''
  } = props?.route?.params || {}

  const styles = makeStyles(colors, isDark, stakesGroup)

  const navigation = useNavigation()
  const store = useStores()

  const {
    cashLeaderboardData,
    filteredLeaderboards,
    leaderboardUserList,
    currentUser,
    updateDate,
    updateNote,
    info,
    lastFilter,
    howItWorks
  } = store.LeaderboardStore

  const flatListRef = useRef()
  const infoRef = useRef<SwipeModalRef>(null)

  const selectedCashPromotion =
    cashLeaderboardData.length > 0 ? cashLeaderboardData[selectedPromotionIndex] : { promotionInfo, promotionUrls, promotionName }
  const [floatView, setFloatView] = useState(!calledFromTxnScreen)
  const [date, setDate] = useState(formatDate(lastFilter?.date || new Date(), DATE_FORMAT.YYYY_MM_DD) || '')
  const [showDateTimePicker, setShowDateTimePicker] = useState(false)
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const [datePickerType, setDatePickerType] = useState('')
  const [selectedTime, setSelectedTime] = useState(undefined)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setLoading] = useState(true)
  const [timePickerItems, setTimePickerItems] = useState([])
  const selectedTimeLabel = useRef('')
  const prevPickerIndex = useRef(0)

  const leaderboardTypeDetails = useMemo(() => {
    if (promotionType === 'myLeaderboard') {
      return store.LeaderboardStore.getMyLeaderboardTypeDetails(props.route?.params) || {}
    } else {
      return store.LeaderboardStore.getLeaderboardTypeDetails(gameType, selectedPromotionIndex, groupId, props.route?.params) || {}
    }
  }, [groupId])

  const isLeaderboardActive = leaderboardTypeDetails.isActive
  const minimumDate = new Date(`${leaderboardTypeDetails?.startDate}`)
  const maximumDate =
    new Date(`${leaderboardTypeDetails?.endDate}`) > new Date() ? new Date() : new Date(`${leaderboardTypeDetails?.endDate}`)

  const { filterDate, filterTime } = useMemo(() => {
    let { startTime = '', endTime = '' } = leaderboardTypeDetails

    switch (leaderboardTypeDetails?.filterType) {
      case 'custom':
        return {
          filterDate:
            leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name ||
            formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A),
          filterTime: ''
        }
      case 'date_time':
        startTime = formatDate(startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        endTime = formatDate(endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        return {
          filterDate: formatDate(lastFilter?.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH),
          filterTime: `${startTime} to ${endTime}`
        }
      case 'date':
        startTime = formatDate(startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        endTime = formatDate(endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        return {
          filterDate: formatDate(lastFilter?.date, DATE_FORMAT.DD_MM_yyyy_DASH),
          filterTime: timePickerItems[prevPickerIndex.current]?.label || `${startTime} to ${endTime}`
        }
    }
    return {
      filterDate: formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A),
      filterTime: ''
    }
  }, [leaderboardTypeDetails, lastFilter])

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, { disableAnimation: true })
    }
    navigation.goBack()
  }

  const refreshUserList = useRef(async (gameType: string, groupId: string, leaderboardId: string, filter?: ObjectType) => {
    setLoading(true)
    if (promotionType === 'myLeaderboard') {
      await store.LeaderboardStore.fetchMyLeaderboardUserLists(filter, groupId)
    } else {
      await store.LeaderboardStore.fetchLeaderboardUserLists(gameType, selectedPromotionIndex, groupId, leaderboardId, filter)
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

  const onChange = (date: Date) => {
    setDate(date.toISOString()?.slice(0, 10) || '')
  }

  const filterTypeDate = () => {
    const filterType = leaderboardTypeDetails?.filterType
    setDatePickerType(filterType)
    switch (filterType) {
      case 'custom':
        setShowDateTimePicker(true)
        break
      case 'date_time':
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
    setShowDateTimePicker(true)
  }

  const openInfoModal = useRef(() => {
    infoRef.current?.show()
  }).current

  const selectionDone = (itemIndex: number, selectedDate = null, _selectedTime = null) => {
    ;(async () => {
      const time = (_selectedTime || selectedTime) ?? leaderboardTypeDetails?.intervals[0]?.startTime
      let _date = selectedDate || date

      if (!time) {
        setSelectedTime(timePickerItems[0]?.value)
      }
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }

      try {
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
      } catch (error) {
        console.log(error)
      }
      refreshUserList(gameType, groupId, null, { index: itemIndex, date: _date, time })
    })()
    setShowDateTimePicker(false)
  }

  const onTimeSelection = (index: number) => {
    const board = filteredLeaderboards.find(
      (element: { startTime: any; stakesGroup: string; gameType: string }) =>
        element.startTime === timePickerItems[index]?.value && element.stakesGroup === stakesGroup && element.gameType === gameFormat
    )

    if (!board) return
    const { text, isIntervalActive = false, finished = false, isAfterStartTime } = getLeaderboardDetails(board)

    navigation.setParams({
      groupId: board?.id,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime
    } as never)
    refreshUserList(gameType, board.id, null, { index, date, time: timePickerItems[index].value })
    setShowDateTimePicker(false)
  }

  const selectionDoneDateOnly = (selectedDate: string) => {
    ;(async () => {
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
      refreshUserList(gameType, groupId, null, { date: _date })
    })()
    setShowDateTimePicker(false)
  }

  const onDateConfirm = (date: Date) => {
    hideDatePicker()
    const dateSliced = formatDate(date, DATE_FORMAT.YYYY_MM_DD) || ''
    setDate(dateSliced)
    if (leaderboardTypeDetails?.filterType === 'date_time') {
      leaderboardTypeDetails?.intervals.length > 1 ? setShowDateTimePicker(true) : selectionDone(0, dateSliced)
    } else {
      selectionDoneDateOnly(dateSliced)
    }
  }

  const lastUpdate = () => formatDate(updateDate, DATE_FORMAT.hh_mm_A_PIPE_DD_MM_YYYY_DASH)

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
          message: 'Previous leaderboard data not available'
        },
        { translate: false }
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
          message: 'Next leaderboard data not available'
        },
        { translate: false }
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
    if (timePickerItems.length) {
      const time = leaderboardTypeDetails?.startTime
      const index = timePickerItems.findIndex((item) => item.value === time)
      setSelectedTime(time)
      prevPickerIndex.current = index || 0
      setSelectedIndexPicker(index || 0)
      selectedTimeLabel.current = timePickerItems[index]?.label
    }
  }, [timePickerItems.length])

  useEffect(() => {
    ;(async () => {
      if (gameType === LeaderboardGameType.CashLeaderboard) {
        if (!cashLeaderboardData?.length) {
          await store.LeaderboardStore.fetchLeaderboardData(gameType)
        }
        const timerItems = store.LeaderboardStore.getLeaderboardTimePicker(stakesGroup, gameFormat)
        setTimePickerItems(timerItems)
      }

      if (promotionType === 'myLeaderboard') {
        const filter: any = store.LeaderboardStore.myLeaderboardInitialFilter(props.route?.params)
        if (leaderboardDate) filter.date = leaderboardDate
        !calledFromTxnScreen && refreshUserList(gameType, groupId, null, filter)
        calledFromTxnScreen && setLoading(false)
      } else if (leaderboardId) {
        refreshUserList(gameType, groupId, leaderboardId, { date: leaderboardDate, time: leaderboardTime })
      } else {
        const filter: any = store.LeaderboardStore.initialFilter(
          gameType,
          selectedPromotionIndex,
          groupId,
          isAfterStartTime,
          isIntervalActive,
          leaderBoardFinished
        )
        if (leaderboardDate) filter.date = leaderboardDate
        refreshUserList(gameType, groupId, null, filter)
      }
    })()

    return () => {
      store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  const RightComponent = useMemo(() => {
    if (howItWorks) {
      return (
        <CustomTouchableOpacity
          onPress={() => {
            navigation.navigate('SpecialSeriesLeaderboardDetails', {
              name: leaderboardTypeDetails?.name,
              description: howItWorks,
              title: 'How it Works?'
            })
          }}
        >
          <Icon name="header-question" color={colors.palette.white} size={24} />
        </CustomTouchableOpacity>
      )
    }
    return undefined
  }, [howItWorks, leaderboardTypeDetails?.name])

  const renderInfoIcon = useCallback(() => (
    isAfterStartTime && (
      <AnimatedInfo
        containerStyle={styles.LeaderboardUpdateView}
        textStyle={styles.LeaderboardInfoText}
        openInfoModal={openInfoModal}
        text={updateNote}
        animated={Device.OS === 'android'}
        backgroundColor={LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.infoBack}
      />
    )
  ), [updateNote])

  return (
    <View style={styles.Container}>
      <ImageBackground source={images[STAKES_IMAGE_BACKGROUND[stakesGroup]?.winnerBackground]}>
        <ScreenHeader
          title={title || `${leaderboardTypeDetails?.name}`}
          rightComponent={RightComponent}
          onBackButtonPress={onBackButtonPress}
          containerStyle={styles.HeaderContainer}
        />
        {(isAfterStartTime && !!filterHeaderText && !isLoading) || promotionType === 'myLeaderboard'
          ? (
            <View style={styles.DateContainer}>
              <LeaderboardDateContainer
                gameType={gameType}
                stakesGroup={stakesGroup}
                date={filterDate}
                time={filterTime}
                onPress={promotionType !== 'myLeaderboard' ? filterTypeDate : null}
                onTimePress={promotionType !== 'myLeaderboard' ? onTimePress : null}
              />
            </View>
          )
          : null}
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
              renderInfoIcon={renderInfoIcon}
            />
            {floatView && currentUser.username && leaderboardUserList?.length
              ? (
                <View style={styles.floatView}>
                  <UserRank
                    rank={currentUser.rank}
                    isPodium={false}
                    username={currentUser.username}
                    points={currentUser.points}
                    prize={currentUser.prize}
                    stakesGroup={stakesGroup}
                  />
                </View>
              )
              : null}
          </View>

          {isAfterStartTime && !!filterHeaderText && promotionType !== 'myLeaderboard' && (
            <View style={styles.buttonsContainer}>
              <CustomTouchableOpacity onPress={onPreviousPress} style={styles.PreviousIconContainer}>
                <Arrow />
              </CustomTouchableOpacity>
              <CustomTouchableOpacity onPress={onNextPress} style={styles.NextIconContainer}>
                <Arrow />
              </CustomTouchableOpacity>
            </View>
          )}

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
          {showDateTimePicker && Device.isIOS && (
            <CustomPicker
              items={timePickerItems || []}
              done={'Done'}
              prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
              isVisible={showDateTimePicker}
              selectedValue={selectedTime}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
                selectedTimeLabel.current = timePickerItems[itemIndex]?.label
              }}
              showPickerText={true}
              onBackdropPress={() => setShowDateTimePicker(false)}
              onPress={() => {
                onTimeSelection(selectedIndexPicker)
                prevPickerIndex.current = selectedIndexPicker
              }}
            />
          )}

          {showDateTimePicker && Device.isAndroid && (
            <CustomPicker
              items={timePickerItems || []}
              prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Different Leaderboard' : 'Select Time'}
              isVisible={showDateTimePicker}
              selectedValue={selectedTime}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
                onTimeSelection(itemIndex)
                prevPickerIndex.current = itemIndex
              }}
              onBackdropPress={() => setShowDateTimePicker(false)}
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

                  {info ? <Field label={'Note'} value={info} /> : null}
                  {updateNote ? <Field label={'Update Note'} value={updateNote} /> : null}
                  {updateDate ? <Field label={'Last Updated'} value={lastUpdate()} /> : null}
                  {filterDate || filterTime ? <Field label={'Showing Leaderboard'} value={`${filterDate} ${filterTime}`} /> : null}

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
      {!isLoading && !calledFromTxnScreen && (
        <FloatingRedirection
          type={gameType === 'cash' ? 'cash' : 'tournament'}
          navigationType={floatingNavigation || (gameType === 'cash' ? 'cash' : 'tournament')}
          goBackRoute={'Leaderboards'}
          isBottomTab={true}
          animated={Device.OS === 'android' || gameType === 'tournament'}
        />
      )}
    </View>
  )
})
