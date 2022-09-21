import React, { memo, useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { get } from 'lodash'

import { CustomPicker, CustomText, CustomTouchableOpacity, LoadProgress, RNDateTimePickerModal, ScreenHeader, SwipeModal } from '@components'
import { checkDateInBetween, checkIsAfter, DATE_FORMAT, Device, formatDate, getDateInUTC, subtractFromDate, TIME_HANDS } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'
import { UserList } from './components/user-list/user-list'
import { UserRank } from './components/user-rank/user-rank'
import { makeStyles } from './leaderboard-info.styles'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'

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
      startingIn: string
      isIntervalActive: boolean
      leaderBoardFinished: boolean
      isAfterStartTime: boolean
      overrideParams?: any
      title?: string
      desc?: string
      leaderboardId?: string
      goBackRoute?:string
    }
  }
}

const screenId = 'leaderboards'

export const LeaderboardInfo: React.FunctionComponent<LeaderboardInfoProps> = observer(props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const [floatView, setFloatView] = useState(true)
  const flatListRef = useRef<FlatList>()
  const [date, setDate] = useState(new Date())
  const [show, setShow] = useState(false)
  const { gameType, startingIn, isIntervalActive, leaderBoardFinished, isAfterStartTime, overrideParams, title, desc, goBackRoute } = props?.route?.params || {}
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const [datePickerType, setDatePickerType] = useState('')
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const infoRef = useRef(null)

  const {
    leaderboardTypeDetails,
    leaderboardUserList,
    currentUser,
    updateDate,
    updateNote,
    info,
    lastFilter,
    isPodium,
    howItWorks
  } = store.LeaderboardStore

  const isLeaderboardActive = leaderboardTypeDetails.isActive || isIntervalActive
  const minimumDate = new Date(`${leaderboardTypeDetails?.startDate}`)
  const maximumDate = new Date(`${leaderboardTypeDetails?.endDate}`) > new Date() ? new Date() : new Date(`${leaderboardTypeDetails?.endDate}`)

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, { disableAnimation: true })
    }
    (() => {
      navigation.goBack()
    })()
  }

  const initialFilter = () => {
    const { endDate, filterType, intervals, updatedLbDate } = leaderboardTypeDetails
    const today = (gameType === 'tournament' && updatedLbDate)
      ? formatDate(updatedLbDate, DATE_FORMAT.YYYY_MM_DD)
      : formatDate(Date.now(), DATE_FORMAT.YYYY_MM_DD)
    let date = checkIsAfter(today, endDate) ? endDate : today
    const currentTime = formatDate(null, DATE_FORMAT.HH)

    // Sending group_id(handled in store) when tournament leaderboard has not started
    if (!isAfterStartTime && gameType === 'tournament') {
      return {}
    }

    let time = get(intervals, '[0].startTime', '')
    switch (filterType) {
      case 'custom': {
        let index = 0
        if (leaderboardTypeDetails.leaderboards) {
          leaderboardTypeDetails.leaderboards.forEach((item, i) => {
            if (item.startDate && item.endDate) {
              const startTime = item.startTime ?? '12:00:00'
              const endTime = item.endTime ?? '23:59:59'
              const currentDate = getDateInUTC(new Date(), true)
              const startDate = getDateInUTC(new Date(`${item.startDate} ${startTime}`))
              const endDate = getDateInUTC(new Date(`${item.endDate} ${endTime}`))
              if (checkDateInBetween(startDate, endDate, currentDate)) {
                index = i
              }
            }
          })
        }
        return { index }
      }
      case 'date_time':
        intervals.forEach(({ startTime, endTime }) => {
          const hour = startTime?.slice(0, 2) || ''
          const endHour = endTime?.slice(0, 2) || ''
          if (+currentTime >= +hour) {
            time = startTime
          } else if (+hour > +endHour && isLeaderboardActive) {
            // In case of midnight leaderboard with 10pm to 4am
            // sending date according to 10pm
            date = subtractFromDate(null, 1, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD)
          }
        })
        return { date, time }
      case 'date': {
        return {
          date,
          time: '00:00:00',
        }
      }
      default:
        return {}
    }
  }

  const leaderBoardPickerItems = leaderboardTypeDetails?.leaderboards?.length
    ? leaderboardTypeDetails.leaderboards.map(item => ({ value: item.id, label: item.name }))
    : leaderboardTypeDetails?.intervals?.map(item => {
      const label = `${formatDate(item.startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)} to ${formatDate(item.endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)}`
      return { value: item.startTime, label }
    })

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      const filter: any = initialFilter()
      await store.LeaderboardStore.fetchLeaderboardUserLists(screenId, gameType, filter, overrideParams)
      setIsLoading(false)
    })()

    return () => {
      store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  const onModalHide = () => {
    infoRef.current?.hide()
  }

  const showDatePicker = () => {
    setDatePickerVisibility(true)
  }
  const hideDatePicker = () => {
    setDatePickerVisibility(false)
  }

  const onChange = date => {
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
        showDatePicker()
        break
      case 'date':
        showDatePicker()
    }
  }

  const filterText = () => {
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
  }

  const openInfoModal = () => {
    infoRef.current && infoRef.current.show()
  }

  const getRightComponent = () => (
    howItWorks ? <CustomTouchableOpacity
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
      : null
  )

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
  const selectionDone = (itemIndex, selectedDate = null, _selectedTime = null) => {
    (async () => {
      setIsLoading(true)
      let time = (_selectedTime || selectedTime) ?? leaderboardTypeDetails?.intervals[0]?.startTime
      let _date = selectedDate || date

      if (!time) {
        time = leaderBoardPickerItems[0].value
        setSelectedTime(time)
      }
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      await store.LeaderboardStore.fetchLeaderboardUserLists(screenId, gameType, { index: itemIndex, date: _date, time })
      setIsLoading(false)
    })()
    setShow(false)
  }

  const selectionDoneDateOnly = selectedDate => {
    (async () => {
      let _date = selectedDate
      setIsLoading(true)
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      await store.LeaderboardStore.fetchLeaderboardUserLists(screenId, gameType, { date: _date })
      setIsLoading(false)
    })()
    setShow(false)
  }

  const onDateConfirm = date => {
    hideDatePicker()
    const dateSliced = date.toISOString()?.slice(0, 10) || ''
    setDate(dateSliced)
    if (leaderboardTypeDetails?.filterType === 'date_time') {
      leaderboardTypeDetails?.intervals.length > 1 ? setShow(true) : selectionDone(0, dateSliced)
    } else {
      selectionDoneDateOnly(dateSliced)
    }
  }

  const dateFormat = () => {
    let { startTime, endTime } = leaderboardTypeDetails?.intervals?.[lastFilter.index || 0] || {}
    if (desc) return desc
    switch (leaderboardTypeDetails?.filterType) {
      case 'custom':
        return (
          leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name ||
          formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A)
        )
      case 'date_time':
        startTime = formatDate(startTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        endTime = formatDate(endTime, DATE_FORMAT.h_mm_A, DATE_FORMAT.HH_mm_ss)
        return `${formatDate(lastFilter.date || new Date(), DATE_FORMAT.DD_MM_yyyy_DASH)} (${startTime} to ${endTime})`

      case 'date':
        return formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_DASH)
    }
    return formatDate(lastFilter.date, DATE_FORMAT.DD_MM_yyyy_hh_mm_A_TO_hh_mm_A)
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
      store.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.UPDATED,
        header: "Not Available",
        message: "Previous leaderboard data not available",
      }, { translate: false })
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
      store.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.UPDATED,
        header: "Not Available",
        message: "Next leaderboard data not available",
      }, { translate: false })
    }
  }

  const filterHeaderText = filterText()

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={title || `${leaderboardTypeDetails?.name}`}
        rightComponent={getRightComponent()}
        onBackButtonPress={goBackRoute && onBackButtonPress}
      />
      {leaderboardTypeDetails && isLoading ? (
        <LoadProgress />
      ) : (
        <>
          {isAfterStartTime && (
            <View
              style={[
                styles.LeaderboardInfoSection,
                { backgroundColor: isPodium ? (isDark ? colors.headerColor : colors.palette.white) : (isDark ? colors.headerColor : colors.palette.greyF2) },
              ]}
            >
              <CustomText style={styles.LeaderboardInfoText}>Leaderboard for {<CustomText style={styles.LeaderboardInfoTextDate}>{dateFormat()}</CustomText>}</CustomText>
              <CustomTouchableOpacity style={styles.LeaderboardUpdateView} onPress={openInfoModal}>
                <CustomText style={styles.LeaderboardUpdateText}>
                  {updateNote ||
                    (gameType !== 'cash'
                      ? 'Rankings will be updated at 7 AM daily'
                      : 'Rankings will be updated within 20 minutes')}
                </CustomText>
                <Icon name="info-icon-big" color={isDark ? colors.palette.greyB3 : colors.palette.black5F} size={10} />
              </CustomTouchableOpacity>
              {!!filterHeaderText && (
                <View style={styles.FilterContainer}>
                  <CustomTouchableOpacity style={styles.FilterButtonContainer} onPress={onPreviousPress}>
                    <View style={styles.PreviousIconContainer}>
                      <Icon name={'more-arrow'} size={5} color={isDark ? colors.palette.black00 : colors.palette.white} />
                    </View>
                    <CustomText style={styles.SelectLeaderboardPrevious}>PREVIOUS</CustomText>
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity onPress={filterTypeDate}>
                    <CustomText style={styles.SelectLeaderboard}>{filterHeaderText}</CustomText>
                  </CustomTouchableOpacity>
                    <CustomTouchableOpacity style={styles.FilterButtonContainer} onPress={onNextPress}>
                      <CustomText style={styles.SelectLeaderboardNext}>NEXT</CustomText>
                      <View style={styles.NextIconContainer}>
                        <Icon name={'more-arrow'} size={5} color={isDark ? colors.palette.black00 : colors.palette.white} />
                      </View>
                    </CustomTouchableOpacity>
                </View>
              )}
            </View>
          )}
          <View style={styles.ListHeaderContainer}>
            <UserList
              floatView={floatView}
              setFloatView={setFloatView}
              gameType={gameType}
              ref={flatListRef}
              isActive={isLeaderboardActive}
              leaderBoardFinished={leaderBoardFinished}
              startingIn={startingIn}
            />
            {floatView && currentUser.username && leaderboardUserList?.length > 0 ? (
              <CustomTouchableOpacity
                onPress={() => {
                  if (currentUser.rank) {
                    scrollToIndex(parseInt(currentUser.rank) - 4)
                    setFloatView(false)
                  } else if (currentUser.rank === null) {
                    navigation.navigate('LeaderboardUserModal', { currentUser: true, gameType, isPodium: true })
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
                />
              </CustomTouchableOpacity>
            ) : null}
          </View>

          <RNDateTimePickerModal
            onChange={event => onChange(event)}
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
                items={leaderBoardPickerItems || []}
                done={'Done'}
                prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
                isVisible={show}
                selectedValue={selectedTime}
                onValueChange={(value, itemIndex) => {
                  setSelectedTime(value)
                  setSelectedIndexPicker(itemIndex)
                }}
                showPickerText={true}
                onBackdropPress={() => setShow(false)}
                onPress={() => {
                  selectionDone(selectedIndexPicker)
                }}
              />
            </>
          )}

          {show && Device.isAndroid && (
            <CustomPicker
              items={leaderBoardPickerItems || []}
              prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Different Leaderboard' : 'Select Time'}
              isVisible={show}
              selectedValue={selectedTime}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
                selectionDone(itemIndex, null, value)
                setShow(false)
              }}
              onBackdropPress={() => setShow(false)}
              pickerStyles={styles.PickerStyle}
              promptStyles={styles.PromptStyle}
              pickerItemsStyle={styles.PickerItemStyle}
            />
          )}
          <SwipeModal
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
                  {dateFormat() && <Field label={'Showing Leaderboard'} value={dateFormat()} />}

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
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} isBottomTab={true} />
    </View>
  )
},)
