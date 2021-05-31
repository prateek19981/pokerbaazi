import React, { memo, useEffect, useRef, useState } from 'react'
import { FlatList, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import moment from 'moment'
import { get } from 'lodash'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { colors, Icon } from '@theme'
import { styles } from './lobby-leaderboard.styles'
import { convertNumberToCommasKLC, Device, images, CustomSvg } from '@utils'
import { CustomPicker, GenericErrorLottie, LoadProgress, ScreenHeader, SwipeModal } from '@components'
import { useStores } from '@models'
import { translate } from '../../../i18n'
import { CustomImage } from '../../../components/custom-image/custom-image'
import { SnackbarDuration, SnackbarStatus } from '../../../components/toaster/constants'
import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'
import { UserList } from './user-list/user-list'
import { URL } from '../../static-screen-urls'

const MAX_SCROLL_ITEMS_OF_FLATLIST = 20

export interface LeaderboardInfoProps {
  route?: {
    params?: {
      gameType: string
      startingIn: string
      isIntervalActive: boolean
      leaderBoardFinished: boolean
    }
  }
}

const ScreenID = 'leaderboards'

export const LeaderboardInfo: React.FunctionComponent<LeaderboardInfoProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const [floatView, setFloatView] = useState(true)
  const flatListRef = useRef<FlatList>()
  const [date, setDate] = useState(new Date())
  const [show, setShow] = useState(false)
  const { gameType, startingIn, isIntervalActive, leaderBoardFinished } = props.route?.params
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const [datePickerType, setDatePickerType] = useState('')
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const infoRef = useRef(null)

  const {
    leaderboardTypeDetails,
    leaderboarduserlist,
    fetchLeaderBoardUserLists,
    currentUser,
    updateDate,
    updateNote,
    info,
    startDate,
    setSelectedLeaderboardListIndex,
    topUsers,
    resetLeaderboardUser,
    showDialog,
    lastFilter,
    isPodium,
  } = rootStore.LeaderBoardStore

  const isLeadrboardActive = leaderboardTypeDetails.isActive || isIntervalActive

  const intialFilter = () => {
    const { endDate, filterType, intervals } = leaderboardTypeDetails
    const today = moment().format('YYYY-MM-DD')
    let date = moment(today).isAfter(endDate) ? endDate : today
    const currentTime = moment().format('HH')

    let time = get(intervals, '[0].startTime', '')
    switch (filterType) {
      case 'custom': {
        return { index: 0 }
      }
      case 'date_time':
        intervals.forEach(({ startTime, endTime }) => {
          const hour = startTime.slice(0, 2)
          const endHour = endTime.slice(0, 2)
          if (+currentTime >= +hour) {
            time = startTime
          } else if (+hour > +endHour && isLeadrboardActive) {
            // In case of mid night leaderboard with 10pm to 4am
            // sending date accoridng to 10pm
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
        const filter = intialFilter()
        await fetchLeaderBoardUserLists(ScreenID, gameType, filter)
        setIsLoading(false)
      })()
      return () => {
        task.cancel()
        resetLeaderboardUser()
      }
    })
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

  const selectionDoneDateOnly = selectedDate => {
    (async () => {
      let _date = selectedDate
      setIsLoading(true)
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      await fetchLeaderBoardUserLists(ScreenID, gameType, { date: _date })
      setIsLoading(false)
    })()
    setShow(false)
  }

  const onChange = date => {
    const dateSliced = date.toISOString().slice(0, 10)
    setDate(dateSliced)
  }

  const handleConfirm = date => {
    hideDatePicker()
    const dateSliced = date.toISOString().slice(0, 10)
    setDate(dateSliced)
    if (datePickerType === 'date_time') {
      setShow(true)
    } else {
      selectionDoneDateOnly(dateSliced)
    }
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
    <TouchableOpacity
      onPress={() => {
        openInfoModal()
      }}
      activeOpacity={0.6}
    >
      <Icon name="info-icon-big" color={colors.palette.white} size={20} />
    </TouchableOpacity>
  )

  const onPressSelected = index => {
    setSelectedLeaderboardListIndex(index)
    navigation.navigate('LeaderboardUserModal', { gameType: gameType })
  }

  const scrollToIndex = (index: number) => {
    const Remainder = index % MAX_SCROLL_ITEMS_OF_FLATLIST
    const MaxRoundOfScroll = Math.floor(index / MAX_SCROLL_ITEMS_OF_FLATLIST) + 1
    for (let i = 1; i <= MaxRoundOfScroll; i++) {
      if (i === MaxRoundOfScroll) {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index })
        }, i * 200)
      } else {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({ index: i * MAX_SCROLL_ITEMS_OF_FLATLIST })
        }, i * 200)
      }
    }
  }

  const selectionDone = itemIndex => {
    (async () => {
      setIsLoading(true)
      let time = selectedTime
      let _date = date
      if (!time) {
        time = leaderBoardPickerItems[0].value
        setSelectedTime(time)
      }
      if (Device.isIOS && leaderboardTypeDetails?.startDate === leaderboardTypeDetails?.endDate) {
        _date = leaderboardTypeDetails?.startDate
        setDate(_date)
      }
      await fetchLeaderBoardUserLists(ScreenID, gameType, { index: itemIndex, date: _date, time })
      setIsLoading(false)
    })()
    setShow(false)
    setSelectedIndexPicker(itemIndex)
  }

  const dateFormate = () => {
    const filterType = leaderboardTypeDetails?.filterType
    let { startTime, endTime } = leaderboardTypeDetails?.intervals?.[lastFilter.index || 0] || {}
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

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={`Leaderboard ${leaderBoardFinished ? 'finished' : 'not started'}`}
      lottieSource={images['image_leaderboard_not_started']}
      style={styles.ErrorMessageImageSize}
      isLottie={false}
      isImage={true}
      info={`Leaderboard ${startingIn.toLowerCase()}. \n May the flops be with you!`}
      actionText={gameType === 'cash' ? 'VIEW CASH PROMOTIONS' : 'VIEW TOURNAMENT PROMOTIONS' }
      onPress={() => {
        navigation.navigate('BrowserView', { uri: gameType === 'cash' ? URL.CASH_PROMOTIONS_OFFERS : URL.TOURNAMENT_PROMOTIONS_OFFERS, title: 'Promotions' })
      }}
    />
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={`${leaderboardTypeDetails?.name}`} rightComponent={getRightComponent()} />
      {leaderboardTypeDetails && isLoading ? (
        <LoadProgress />
      ) : (
        <>
          {leaderboarduserlist.length === 0 && !isLeadrboardActive ? (
            <>
              {new Date(leaderboardTypeDetails.startDate) < new Date() && (
                <View style={styles.LeaderboardInfoSection}>
                  <Text style={styles.LeaderboardInfoText}>Leaderboard for {dateFormate()}</Text>
                  <Text style={styles.LeaderboardUpdateText}>
                    {gameType !== 'cash'
                      ? 'Rankings will be updated at 7 AM daily'
                      : 'Rankings will be updated every 20 minutes'}
                  </Text>
                  {!!filterHeaderText && (
                    <TouchableOpacity onPress={filterTypeDate} activeOpacity={0.6}>
                      <Text style={styles.SelectLeaderboard}>{filterHeaderText}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
              <View style={{ flex: 0.5 }}>{listEmptyComponent()}</View>
            </>
          ) : (
            <>
              <View style={[styles.LeaderboardInfoSection, { backgroundColor: (isPodium ? colors.palette.white : colors.palette.greyF2) }]}>
                <Text style={styles.LeaderboardInfoText}>Leaderboard for {dateFormate()}</Text>
                <Text style={styles.LeaderboardUpdateText}>
                  {gameType !== 'cash'
                    ? 'Rankings will be updated at 7 AM daily'
                    : 'Rankings will be updated every 20 minutes'}
                </Text>
                {!!filterHeaderText && (
                  <TouchableOpacity onPress={filterTypeDate} activeOpacity={0.6}>
                    <Text style={styles.SelectLeaderboard}>{filterHeaderText}</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.ListHeaderConatiner}>
                <UserList
                  floatView={floatView}
                  setFloatView={setFloatView}
                  gameType={gameType}
                  ref={flatListRef}
                  isActive={isLeadrboardActive}
                />

                {floatView && currentUser.username && leaderboarduserlist?.length > 0 ? (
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
                    activeOpacity={0.6}
                  >
                    <View>
                      <CustomSvg.Svg height={56} width={Device.screenWidth - 40}>
                        <CustomSvg.Defs>
                          <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                            <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
                            <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan2C} stopOpacity="1" />
                          </CustomSvg.LinearGradient>
                        </CustomSvg.Defs>
                        <CustomSvg.Rect rx={6} ry={6} x="0" y="0" width="100%" height="56" fill="url(#grad)" />
                      </CustomSvg.Svg>
                      <View style={styles.LinearGradientContainer}>
                        <View style={styles.LinearGradientContentContainer}>
                          <View style={styles.FistItemRowContent}>
                            {currentUser.rank === null ? (
                              <Text style={styles.LinearGradientText}>N/R</Text>
                            ) : (
                              <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>
                            )}
                          </View>
                          <View style={styles.SecondItemRowContent}>
                            <Text style={styles.LinearGradientText} numberOfLines={1} ellipsizeMode={'tail'}>
                              {currentUser.username}{' '}
                            </Text>
                          </View>
                          <View style={styles.ThirdItemRowContent}>
                            <Text style={styles.LinearGradientText}>
                              {convertNumberToCommasKLC(currentUser.points, true, false)}
                            </Text>
                          </View>
                          <View style={styles.FourthItemRowContent}>
                            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
                            {currentUser.prize === '' ? (
                              <Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>
                            ) : (
                              <Text style={styles.LinearGradientText}>
                                {'\u20B9'}
                                {convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}
                              </Text>
                            )}
                          </View>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                ) : null}
              </View>
            </>
          )}

          <DateTimePickerModal
            onChange={event => onChange(event)}
            customCancelButtonIOS={props1 => null}
            customHeaderIOS={props1 => null}
            pickerContainerStyleIOS={styles.DatePickerContainer}
            modalStyleIOS={styles.DatePickerModalStyle}
            isVisible={isDatePickerVisible}
            date={new Date(date)}
            mode="date" // always date because using custom time picker
            type={datePickerType} // custom property to check picker type date| datetime|time
            headerTextIOS={'Select a date for LeaderBoard'}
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
            <View style={styles.IosPickerContainer}>
              <View style={styles.IosPickerHeaderContainer}>
                <Text style={styles.PickerType}>
                  {leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
                </Text>
                <Text style={styles.DoneButton} onPress={() => selectionDone(selectedIndexPicker)}>
                  Done
                </Text>
              </View>
              <CustomPicker
                items={leaderBoardPickerItems || []}
                prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
                isVisible={show}
                selectedValue={selectedTime}
                onValueChange={(value, itemIndex) => {
                  setSelectedTime(value)
                  setSelectedIndexPicker(itemIndex)
                  Device.isAndroid && selectionDone(itemIndex)
                  Device.isAndroid && setShow(false)
                }}
                onBackdropPress={() => setShow(false)}
              />
            </View>
          )}

          {show && Device.isAndroid && (
            <CustomPicker
              items={leaderBoardPickerItems || []}
              prompt={leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}
              isVisible={show}
              selectedValue={selectedTime}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
                selectionDone(itemIndex)
                setShow(false)
              }}
              onBackdropPress={() => setShow(false)}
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
                <View style={styles.ModalInfoInnerConatiner}>
                  <Text style={styles.ModalHeading}>{leaderboardTypeDetails?.name}</Text>

                  {!!info && <Field label={'Note'} value={info} />}
                  {!!updateNote && <Field label={'Update Note'} value={updateNote} />}
                  {!!updateDate && <Field label={'Last Updated'} value={lastUpdate()} />}
                  {dateFormate() && <Field label={'Showing Leaderboard'} value={dateFormate()} />}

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
