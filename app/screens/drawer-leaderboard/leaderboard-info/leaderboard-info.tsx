import React, { memo, useEffect, useRef, useState } from 'react'
import { FlatList, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import { get } from 'lodash'

import { CustomPicker, LoadProgress, ScreenHeader, SwipeModal, RNDateTimePickerModal } from '@components'
import { colors, Icon } from '@theme'
import { Device } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'
import { UserList } from './components/user-list/user-list'
import { UserRank } from './components/user-rank/user-rank'
import { styles } from './leaderboard-info.styles'

const MAX_SCROLL_ITEMS = 20

interface FieldProps {
  label: string
  value: string
}

const Field = memo((props: FieldProps) => {
  const { label = '', value = '' } = props
  return (
    <View style={styles.infoTextView}>
      <Text style={styles.ModalLabel}>{label}</Text>
      <Text style={styles.ModalValue}>{value}</Text>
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

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute)
    } else {
      navigation.goBack()
    }
  }

  const initialFilter = () => {
    const { endDate, filterType, intervals, updatedLbDate } = leaderboardTypeDetails
    const today = gameType === 'tournament' && updatedLbDate ? moment(updatedLbDate).format('YYYY-MM-DD') : moment().format('YYYY-MM-DD')
    let date = moment(today).isAfter(endDate) ? endDate : today
    const currentTime = moment().format('HH')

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
              const currentDate = moment(new Date()).utc(true)
              const startDate = moment(new Date(`${item.startDate} ${startTime}`))
              const endDate = moment(new Date(`${item.endDate} ${endTime}`))
              if (currentDate.isBetween(startDate, endDate)) {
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
            // In case of mid night leaderboard with 10pm to 4am
            // sending date according to 10pm
            date = moment()
              .subtract(1, 'day')
              .format('YYYY-MM-DD')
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
      const label = `${moment(item.startTime, 'HH:mm:ss').format('h:mm A')} to ${moment(item.endTime, 'HH:mm:ss').format('h:mm A')}`
      return { value: item.startTime, label: label }
    })

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        const filter: any = initialFilter()
        await store.LeaderboardStore.fetchLeaderboardUserLists(screenId, gameType, filter, overrideParams)
        setIsLoading(false)
      })()
    })

    return () => {
      task.cancel()
      store.LeaderboardStore.resetLeaderboardUser()
    }
  }, [])

  const onModalHide = () => {
    infoRef.current.hide()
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
    switch (filterType) {
      case 'custom':
        setShow(true)
        break
      case 'date_time':
        showDatePicker()
        setDatePickerType('date_time')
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
        msgTitle = 'SELECT DIFFERENT DATE AND TIME'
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
    howItWorks ? <TouchableOpacity
      onPress={() => {
        navigation.navigate('SpecialSeriesLeaderboardDetails', {
          name: leaderboardTypeDetails?.name,
          description: howItWorks,
          title: 'How it Works?'
        })
      }}
      activeOpacity={config.BUTTON_ACTIVE_OPACITY}
    >
      <Icon name="header-question" color={colors.palette.white} size={24} />
    </TouchableOpacity>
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

  const handleConfirm = date => {
    hideDatePicker()
    const dateSliced = date.toISOString()?.slice(0, 10) || ''
    setDate(dateSliced)
    if (datePickerType === 'date_time') {
      leaderboardTypeDetails?.intervals.length > 1 ? setShow(true) : selectionDone(0, dateSliced)
    } else {
      selectionDoneDateOnly(dateSliced)
    }
  }

  const dateFormat = () => {
    const filterType = leaderboardTypeDetails?.filterType
    let { startTime, endTime } = leaderboardTypeDetails?.intervals?.[lastFilter.index || 0] || {}
    if (desc) return desc
    switch (filterType) {
      case 'custom':
        return (
          leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name ||
          moment(lastFilter.date).format('DD-MM-yyyy (hh:mm A to hh:mm A) ')
        )
      case 'date_time':
        startTime = moment(startTime, 'HH:mm:ss').format('hh:mm A')
        endTime = moment(endTime, 'HH:mm:ss').format('hh:mm A')
        return `${moment(lastFilter.date || new Date()).format(
          'DD-MM-yyyy',
        )} (${startTime} to ${endTime})`

      case 'date':
        return moment(lastFilter.date).format('DD-MM-yyyy')
    }
    return moment(lastFilter.date).format('DD-MM-yyyy (hh:mm A to hh:mm A) ')
  }

  const lastUpdate = () => {
    return moment(updateDate).format('hh:mm A | DD-MM-YYYY')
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
                { backgroundColor: isPodium ? colors.palette.white : colors.palette.greyF2 },
              ]}
            >
              <Text style={styles.LeaderboardInfoText}>Leaderboard for {dateFormat()}</Text>
              <TouchableOpacity
                style={styles.LeaderboardUpdateView}
                onPress={openInfoModal}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              >
                <Text style={styles.LeaderboardUpdateText}>
                  {updateNote ||
                    (gameType !== 'cash'
                      ? 'Rankings will be updated at 7 AM daily'
                      : 'Rankings will be updated within 20 minutes')}
                </Text>
                <Icon name="info-icon-big" color={colors.palette.black5F} size={10} />
              </TouchableOpacity>
              {!!filterHeaderText && (
                <TouchableOpacity onPress={filterTypeDate} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
                  <Text style={styles.SelectLeaderboard}>{filterHeaderText}</Text>
                </TouchableOpacity>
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
              <TouchableOpacity
                onPress={() => {
                  if (currentUser.rank) {
                    scrollToIndex(parseInt(currentUser.rank) - 4)
                    setFloatView(false)
                  } else if (currentUser.rank === null) {
                    navigation.navigate('LeaderboardUserModal', { currentUser: true, gameType, isPodium: true })
                  }
                }}
                style={styles.floatView}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              >
                <UserRank
                  rank={currentUser.rank}
                  isPodium={false}
                  username={currentUser.username}
                  points={currentUser.points}
                  prize={currentUser.prize}
                />
              </TouchableOpacity>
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
            minimumDate={new Date(`${leaderboardTypeDetails?.startDate}`)}
            maximumDate={
              new Date(`${leaderboardTypeDetails?.endDate}`) > new Date()
                ? new Date()
                : new Date(`${leaderboardTypeDetails?.endDate}`)
            }
            onConfirm={handleConfirm}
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
                  <Text style={styles.ModalHeading}>{leaderboardTypeDetails?.name}</Text>

                  {!!info && <Field label={'Note'} value={info} />}
                  {!!updateNote && <Field label={'Update Note'} value={updateNote} />}
                  {!!updateDate && <Field label={'Last Updated'} value={lastUpdate()} />}
                  {dateFormat() && <Field label={'Showing Leaderboard'} value={dateFormat()} />}

                  <View style={styles.ModalFD}>
                    <TouchableOpacity style={styles.ButtonContainer} onPress={onModalHide}>
                      <Text style={styles.OkText}>OKAY</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </SwipeModal>
        </>
      )}
    </View>
  )
},)
