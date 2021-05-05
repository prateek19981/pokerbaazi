import React, { useRef, useEffect, useCallback, useState, memo } from 'react'
import {
  InteractionManager,
  FlatList,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native'
import moment from 'moment'
import { get } from 'lodash'
import { split } from 'ramda'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { styles } from './lobby-leaderboard.styles'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import {
  LoadProgress,
  ScreenHeader,
  CardView,
  useToaster,
  SwipeModal, GenericErrorLottie,
} from '@components'
import { useStores } from '@models'
import { translate } from '../../../i18n'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { CustomImage } from '../../../components/custom-image/custom-image'
import { SnackbarDuration, SnackbarStatus } from '../../../components/toaster/constants'

import LeaderBoardOne from '../assets/winner-one-icon.svg'
import LeaderBoardTwo from '../assets/winner-two-icon.svg'
import LeaderBoardThree from '../assets/winner-three-icon.svg'
import BlueInfoIcon from '../../../components/toaster/assets/blue-info-icon.svg'
import { URL } from '../../static-screen-urls'
import RNPickerSelect from 'react-native-picker-select'

const noResultsImage = images['image_no_leaderboard']
const prizeIcon = images['image_buyIn_icon']
const MAX_SCROLL_ITEMS_OF_FLATLIST = 25
const ITEM_HEIGHT = 50

export interface LeaderboardInfoProps {
  route?: {
    params?: {
      gameType: string
    }
  }
}

const ScreenID = 'leaderboards'

export const LeaderboardInfo: React.FunctionComponent<LeaderboardInfoProps> = observer(props => {
  const navigation = useNavigation()
  const couponRef = useRef(null)
  const rootStore = useStores()
  const [floatView, setFloatView] = useState(true)
  const flatListRef = useRef<FlatList>()
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [date, setDate] = useState('')
  const [mode, setMode] = useState('date')
  const [show, setShow] = useState(false)
  const [isVisible, setIsvisible] = useState(false)
  const ref = useRef(null)
  const { gameType } = props.route?.params
  const { showTourneyLoader, setShowTourneyLoader } = rootStore.HomeTourneysList
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const [datePickerType, setDatePickerType] = useState()
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const pickerRef = useRef(null)
  useToaster(ScreenID, rootStore.LeaderBoardStore)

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
    clearRequests,
    removeRequest,
    resetLeaderboardUser,
    showDialog,
    lastFilter
  } = rootStore.LeaderBoardStore

  const intialFilter = () => {
    const { endDate, filterType, intervals } = leaderboardTypeDetails
    const today = moment().format('YYYY-MM-DD')
    const date = moment(today).isAfter(endDate) ? endDate : today
    const currentTime = moment().format('HH')
    let time = get(intervals, '[0].startTime', '')
    switch (filterType) {
      case 'custom':
        return { index: 0 }
      case 'date_time':
        intervals.forEach(({ startTime }) => {
          const hour = startTime.slice(0, 2)
          if (+currentTime >= +hour) {
            time = startTime
          }
        })
        return { date, time: time }
      case 'date':
        return {}
      default: return {}
    }
  }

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
  }, [leaderboarduserlist])

  const onModalHide = () => {
    setIsvisible(false)
  }

  const showDatePicker = () => {
    setDatePickerVisibility(true)
  }
  const hideDatePicker = () => {
    setDatePickerVisibility(false)
  }

  const handleConfirm = (date) => {
    const dateSliced = date.toISOString().slice(0, 10)
    setDate(dateSliced)
    hideDatePicker()
  }

  useEffect(() => {
    if (show) {
      pickerRef.current.togglePicker()
    }
  }, [show])

  const filterTypeDate = () => {
    const filterType = leaderboardTypeDetails?.filterType
    switch (filterType) {
      case 'custom':
        setShow(true)
        break
      case 'date_time':
        setDatePickerType("date_time")
        showDatePicker()
        break
      case 'date':
        // selectionDoneDateOnly()
    }
  }

  const filterText = () => {
    const filterType = leaderboardTypeDetails?.filterType
    let msgTitle = ""
    switch (filterType) {
      case 'custom':
        msgTitle = 'SELECT DIFFERENT LEADERBOARD'
        break
      case 'date_time':
        msgTitle = 'SELECT DIFFERENT DATE AND TIME'
        break
      case 'date':
        // msgTitle = 'SELECT DIFFERENT Date'
        // not showing any picker
        break
    }
    return msgTitle
  }

  const openInfoModal = () => {
    setIsvisible(true)
  }

  const getRightComponent = () => (
    <TouchableOpacity onPress={() => { leaderboarduserlist && leaderboarduserlist.length && openInfoModal() }}>
      <Icon name="info-icon-big" color={colors.palette.white}
        size={20}/>
    </TouchableOpacity>

  )

  const onPressSelected = (index) => {
    setSelectedLeaderboardListIndex(index)
    navigation.navigate('LeaderboardUserModal', { gameType })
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

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const selectionDone = (itemIndex) => {
    (async () => {
      setIsLoading(true)
      await fetchLeaderBoardUserLists(ScreenID, gameType, { index: itemIndex, date: date, time: selectedTime })
      setIsLoading(false)
    })()
    setShow(false)
    setSelectedIndexPicker(itemIndex)
  }

  const onViewRef = React.useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex((item) => {
      return item.item.rank === currentUser.rank
    })
    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  })

  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 })

  const dateFormate = () => {
    const filterType = leaderboardTypeDetails?.filterType
    let { startTime, endTime } = leaderboardTypeDetails?.intervals?.[lastFilter?.index || 0] || {}
    switch (filterType) {
      case 'custom':
        return leaderboardTypeDetails?.leaderboards?.[lastFilter.index]?.name || moment(startDate).format('DD-MM-yyyy (hh:mm A to hh:mm A) ')
      case 'date_time':
        startTime = moment(startTime, 'HH:mm:ss').format('hh:mm A')
        endTime = moment(endTime, 'HH:mm:ss').format('hh:mm A')
        return `${moment(lastFilter.date).format('DD-MM-yyyy')} (${startTime} to ${endTime})`
      case 'date':
        return moment(startDate).format('DD-MM-yyyy')
    }
    return moment(startDate).format('DD-MM-yyyy (hh:mm A to hh:mm A) ')
  }

  const lastUpdate = () => {
    return moment(updateDate).format('hh:mm A | DD-MM-YYYY')
  }

  const renderItem = useCallback((item, index) => {
    return (
      <TouchableOpacity style={styles.ItemContainer} onPress={() => onPressSelected(index)} activeOpacity={0.9}>
        {item.username === currentUser.username ? (
          <CardView style={styles.CardContainer}>
            <Svg height={60} width={Device.screenWidth - 40}>
              <Defs>
                <LinearGradient id='grad' x1='0' y1='0' x2='1' y2='0'>
                  <Stop offset='0' stopColor={colors.palette.blue01} stopOpacity='1' />
                  <Stop offset='1' stopColor={colors.palette.cyan37} stopOpacity='1' />
                </LinearGradient>
              </Defs>
              <Rect rx={6} ry={6} x='0' y='0' width='100%' height='60' fill='url(#grad)' />
            </Svg>
            <View style={styles.LinearGradientContainer}>
              <View style={styles.LinearGradientContentContainer}>
                <View style={styles.FistItemRowContent}>
                  <Text style={styles.LinearGradientText}>
                    {item.rank}
                  </Text>
                </View>
                <View style={styles.SecondItemRowContent}>
                  <Text style={styles.LinearGradientText}>
                    {item.username}
                  </Text>
                </View>
                <View style={styles.ThirdItemRowContent}>
                  <Text style={styles.LinearGradientText}>
                    {convertNumberToCommasKLC(item.points, true, false)}
                  </Text>
                </View>
                <View style={styles.FourthItemRowContent}>
                  <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
                  {currentUser.prize === ''
                    ? (<Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>)
                    : <Text numberOfLines={1} style={styles.LinearGradientText}>
                      {'\u20B9'}{convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}
                    </Text>}
                </View>
              </View>
            </View>
          </CardView>
        ) : (
          <CardView style={styles.CardContainer}>
            <View style={styles.FistItemRowContent}>
              <Text style={styles.TextParagraph}>
                {item.rank}
              </Text>
            </View>
            <View style={styles.SecondItemRowContent}>
              <Text style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
                {item.username}
              </Text>
            </View>
            <View style={styles.ThirdItemRowContent}>

              <Text style={styles.TextPrimaryBlack}>
                {convertNumberToCommasKLC(item.points, true, false)}
              </Text>
            </View>
            <View style={styles.FourthItemRowContent}>
              <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
              {item.prize === ''
                ? (<Text style={styles.TextPrimaryLevel}>{'\u20B9'} 0</Text>)
                : <Text style={styles.TextPrimaryLevel}>{'\u20B9'}
                  {convertNumberToCommasKLC(item.prize.split(' ')[0], true, false)}
                </Text>}
            </View>
          </CardView>
        )}
      </TouchableOpacity>
    )
  }, [])

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardUsersFound`)}
      lottieSource={noResultsImage}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noLeaderBoardAvailableActiontext`)}
      onPress={() => { navigation.navigate('BrowserView', { uri: URL.PROMOTIONS_OFFERS, title: 'Promotions' }) }}
    />
  )
  const filterHeaderText = filterText()

  const leaderBoardPickerItems = leaderboardTypeDetails?.leaderboards?.length
    ? leaderboardTypeDetails.leaderboards.map(item => ({ value: item.name, label: item.name }))
    : leaderboardTypeDetails?.intervals?.map(item => ({ value: item.startTime, label: item.startTime }))

  return (
    <View style={styles.Container}>
      <ScreenHeader title={`${leaderboardTypeDetails?.name}`} rightComponent={getRightComponent()} />
      {leaderboardTypeDetails && isLoading ? <LoadProgress /> : (
        <>

          <View style={styles.LeaderboardInfoSection}>
            <Text style={styles.LeaderboardInfoText}>Leaderboard for { dateFormate() }</Text>
            {!!filterHeaderText && (<Text
              style={styles.SelectLeaderboard}
              onPress={filterTypeDate}>
              {filterHeaderText}
            </Text>)}
          </View>
          { leaderboarduserlist.length
            ? <View style={styles.WinnerTopContainer}>
              <View style={styles.TopWinnerView}>
                <View style={styles.BadgeInnerView}>
                  <Text style={styles.WinnerName}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {topUsers['rank2'].username}
                  </Text>
                  <TouchableOpacity
                    style={styles.BadgeView}
                    activeOpacity={0.9}
                    onPress={() => {
                      navigation.navigate('LeaderboardUserModal', { rankName: 'rank2', gameType })
                    }
                    }>
                    <LeaderBoardTwo style={styles.Badge} />
                    {topUsers['rank2'].prize === ''
                      ? (<Text style={styles.PrizeText}>{'\u20B9'} 0</Text>)
                      : <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank2'].prize.split(' ')[0], true, false)}</Text>}
                    <View style={styles.TopUserPoints}>
                      <Text style={styles.Points}>
                        {convertNumberToCommasKLC(topUsers['rank2'].points, true, false)}
                      </Text>
                      <Text style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</Text>
                    </View>

                  </TouchableOpacity>
                </View>
                <View style={styles.BadgeTopWinner}>
                  <Text style={styles.WinnerName}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>{topUsers['rank1'].username}</Text>
                  <TouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => {
                    navigation.navigate('LeaderboardUserModal', { rankName: 'rank1', gameType })
                  }}>
                    <LeaderBoardOne style={styles.Badge} />
                    {topUsers['rank1'].prize === ''
                      ? (<Text style={styles.PrizeText}>{'\u20B9'} 0</Text>)
                      : <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank1'].prize.split(' ')[0], true, false)}</Text>}
                    <View style={styles.TopUserPoints}>
                      <Text style={styles.Points}>
                        {convertNumberToCommasKLC(topUsers['rank1'].points, true, false)}
                      </Text>
                      <Text style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</Text>
                    </View>
                  </TouchableOpacity>

                </View>
                <View style={styles.BadgeInnerView}>
                  <Text style={styles.WinnerName}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>{topUsers['rank3'].username}</Text>
                  <TouchableOpacity style={styles.BadgeView} activeOpacity={0.9} onPress={() => {
                    navigation.navigate('LeaderboardUserModal', { rankName: 'rank3', gameType })
                  }}>
                    <LeaderBoardThree style={styles.Badge} />
                    {topUsers['rank3'].prize === ''
                      ? (<Text style={styles.PrizeText}>{'\u20B9'} 0</Text>)
                      : <Text style={styles.PrizeText}>{'\u20B9'}{convertNumberToCommasKLC(topUsers['rank3'].prize.split(' ')[0], true, false)}</Text>}
                    <View style={styles.TopUserPoints}>
                      <Text style={styles.Points}>
                        {convertNumberToCommasKLC(topUsers['rank3'].points, true, false)}
                      </Text>
                      <Text style={styles.PointsText}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            : null}

          <View style={{ flex: 1 }}>
            {
              leaderboarduserlist.length
                ? <View style={styles.HeaderContentContainer}>
                  <View style={styles.RankContainer}>
                    <Text style={styles.TextCaption}>Rank</Text>
                  </View>
                  <View style={[styles.RankContainer, { alignItems: 'flex-start', marginLeft: 15 }]}>
                    <Text style={styles.TextCaption}>Player</Text>
                  </View>
                  <View style={[styles.RankContainer, styles.ML20]}>
                    <Text style={styles.TextCaption}>{leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'}</Text>
                  </View>
                  <View style={styles.RankContainer}>
                    <Text style={[styles.TextCaption, styles.MR10]}>Prize</Text>
                  </View>
                </View>
                : null}
            {
              <FlatList
                viewabilityConfig={viewConfigRef.current}
                onViewableItemsChanged={onViewRef.current}
                ref={flatListRef}
                data={leaderboarduserlist}
                renderItem={({ item, index }) => renderItem(item, index)}
                getItemLayout={getItemLayout}
                keyExtractor={item => String(item.rank)}
                contentContainerStyle={styles.FlatListContentContainer}
                ListEmptyComponent={listEmptyComponent}
              />
            }
            {
              floatView && leaderboarduserlist.length && currentUser.username
                ? <TouchableOpacity onPress={
                  () => {
                    if (currentUser.rank) {
                      scrollToIndex(parseInt(currentUser.rank) - 5)
                      setFloatView(false)
                    } else {
                      rootStore.ToasterStore.addSnackbar(translate('accountApi.failedToBeTopUser'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
                    }
                  }
                }
                style={styles.floatView}
                activeOpacity={0.9}>
                  <View style={styles.MRB12}>
                    <Svg height={56} width={Device.screenWidth - 40}>
                      <Defs>
                        <LinearGradient id='grad' x1='0' y1='0' x2='1' y2='0'>
                          <Stop offset='0' stopColor={colors.palette.blue01} stopOpacity='1' />
                          <Stop offset='1' stopColor={colors.palette.cyan2C} stopOpacity='1' />
                        </LinearGradient>
                      </Defs>
                      <Rect rx={6} ry={6} x='0' y='0' width='100%' height='56' fill='url(#grad)' />
                    </Svg>
                    <View style={styles.LinearGradientContainer}>
                      <View style={styles.LinearGradientContentContainer}>
                        <View style={styles.FistItemRowContent}>
                          {currentUser.rank === null ? (<Text style={styles.LinearGradientText}>N/R</Text>) : <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>}
                        </View>
                        <View style={styles.SecondItemRowContent}>
                          <Text style={styles.LinearGradientText}
                            numberOfLines={1}
                            ellipsizeMode={'tail'}>{currentUser.username} </Text>
                        </View>
                        <View style={styles.ThirdItemRowContent}>
                          <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(currentUser.points, true, false)}</Text>
                        </View>
                        <View style={styles.FourthItemRowContent}>
                          <CustomImage source={prizeIcon} style={styles.PrizeIcon} />
                          {currentUser.prize === ''
                            ? (<Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>)
                            : <Text style={styles.LinearGradientText}>{'\u20B9'}{convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}</Text>}
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
                : null}
          </View>

          <DateTimePickerModal
            onChange={event => handleConfirm(
              event
            )}
            customCancelButtonIOS={props1 => null}
            customHeaderIOS={props1 => null}
            pickerContainerStyleIOS={{ padding: 15, paddingBottom: 0 }}
            modalStyleIOS={{ justifyContent: 'center' }}
            isVisible={isDatePickerVisible}
            mode="date" // always date because using custom time picker
            type={datePickerType} // custom property to check picker type date| datetime|time
            headerTextIOS={"Select a date for LeaderBoard"}
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            minimumDate={new Date(`${leaderboardTypeDetails?.startDate}`)}
            maximumDate={new Date(`${leaderboardTypeDetails?.endDate}`)}
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
            onHide={() => setShow(true)}
          />

          {show &&
          <View style={styles.PickerContainer}>
            {Platform.OS === 'android' && <View style={styles.PickerHeaderContainer}>
              <Text style={styles.PickerTypeText}>{leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time'}</Text>
              <Text style={styles.PickerDone}
                onPress={() => selectionDone(selectedIndexPicker)}>Done</Text>
            </View>}
            <RNPickerSelect
              ref={pickerRef}
              style={{
                viewContainer: styles.ViewContainer,
                placeholder: styles.PlaceholderText,
                inputAndroid: styles.InputAndroidPicker,
                inputAndroidContainer: styles.InputAndroidContainer,
              }}
              placeholder={{}}
              onValueChange={(value, itemIndex) => {
                setSelectedTime(value)
                setSelectedIndexPicker(itemIndex)
              }
              }
              InputAccessoryView={() =>
                <View style={styles.PickerHeaderContainer}>
                  <Text style={styles.PickerTypeText}>{leaderboardTypeDetails?.leaderboards?.length ? 'Select Leaderboard' : 'Select Time' }</Text>
                  <Text style={styles.PickerDone} onPress={() => selectionDone(selectedIndexPicker)}>Done</Text>
                </View>
              }
              items={leaderBoardPickerItems}
              onDonePress={() => pickerRef.current.togglePicker()}
              onClose={() => setShow(false)}
              useNativeAndroidPickerStyle={false}
              textInputProps={null}
              touchableWrapperProps={{
                style: Platform.OS === 'ios' ? {} : styles.BottomBorder,
              }}
            />
          </View>
          }

        </>)}
      <SwipeModal
        isVisible={isVisible}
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
              <Field label={'Last Updated'}
                value={lastUpdate()} />
              <Field label={'Showing Leaderboard'}
                value={dateFormate()} />

              <View style={styles.ModalFD}>
                <TouchableOpacity style={styles.ButtonContainer} onPress={onModalHide}>
                  <Text style={styles.OkText}>OKAY</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
})

interface FieldProps {
  label: string,
  value: string,
}

const Field = memo((props: FieldProps) => {
  const {
    label = '',
    value = ''
  } = props
  return (
    <View style={styles.infoTextView}>
      <Text style={styles.ModalLabel}>{label}</Text>
      <Text style={styles.ModalValue}>{value}</Text>
    </View>
  )
})
