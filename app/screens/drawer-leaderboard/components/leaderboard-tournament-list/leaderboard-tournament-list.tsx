import React, { useCallback, useRef } from 'react'
import { FlatList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, GenericErrorLottie } from '@components'
import {
  checkDateInBetween,
  checkIsAfter,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  formatDate,
  getCountDownTime,
  getDateDifference,
  getDateInUTC,
  getFormattedDate,
  images,
  TIME_HANDS,
} from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { LeaderboardGameType } from '@constants'

import { makeStyles } from './leaderboard-tournament-list-styles'

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon'
}

const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

const getLeaderboardTournamentDetails = (item, isDark) => {
  const currentTime = getDateInUTC(formatDate(null, DATE_FORMAT.HH_mm_ss), false, DATE_FORMAT.HH_mm_ss )
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item.startDate} ${item.startTime}`))
  const isAfterStartTime = checkIsAfter( currentDate, startDate )
  const endDate = getDateInUTC(new Date(`${item.endDate} ${item.endTime}`))
  const isAfterEndTime = checkIsAfter(currentDate, endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals.map(i => {
      const _startTime = getDateInUTC(i.startTime, null,  DATE_FORMAT.HH_mm_ss)
      const _endTime = getDateInUTC(i.endTime,null,  DATE_FORMAT.HH_mm_ss)
      const inBetweenInterval = checkDateInBetween(_startTime, _endTime, currentTime)
      console.log(" line 49=====> ", _startTime, currentTime)
      const diff = getDateDifference(_startTime, currentTime, TIME_HANDS.SECONDS )
      const isActive =
        !(isAfterEndTime) &&
        isAfterStartTime &&
        (diff === 0 || inBetweenInterval)
      return { diff, isActive, startTime: i.startTime }
    }) || []
  const isIntervalActive = intervalInfo.filter(i => i.isActive).length > 0
  const startTimeForNextInterval = intervalInfo
    .filter(i => i.diff > 0)
    .reduce((prev, curr) => (prev?.diff < curr?.diff ? prev : curr), null)

  if (item.isActive || isIntervalActive) {

    const endDate = Date.now() + (item.startTime > item.endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${item.endTime}`)

    return {
      text: BUTTON_TEXT.ACTIVE,
      isIntervalActive,
      isAfterStartTime,
      countDownTime,
    }

  } else if (isAfterEndTime) {
    return {
      buttonStyle: { backgroundColor: colors.palette.redC5 },
      text: BUTTON_TEXT.FINISHED,
      finished: true,
      isAfterStartTime
    }
  } else {
    let time
    let alreadyStarted = false
    if (new Date(item?.startDate) < new Date()) {
      const leaderboardStartTime =
        startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
      console.log(" log========> ", leaderboardStartTime)
      const startTime = getDateInUTC(leaderboardStartTime, null,  DATE_FORMAT.HH_mm_ss)
      console.log(" line 88=====> ", startTime, currentTime)
      const _time = getDateDifference(startTime, currentTime, TIME_HANDS.HOURS)
      if (_time === 0) {
        console.log(" line 91=====> ", startTime, currentTime)
        const timeInMin = getDateDifference(startTime, currentTime, TIME_HANDS.MINUTES)
        time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
        alreadyStarted = timeInMin <= 0
      } else if (_time < 0) {
        time = `${24 + _time}h`
      } else {
        time = `${_time}h`
      }
    } else {
      const _time = startDate.diff(currentDate, 'days')
      if (_time > 0) {
        time = `${_time}d`
      } else {
        console.log(" line 105=====> ", startDate, currentTime)
        const timeInHrs = getDateDifference(startDate, currentDate, TIME_HANDS.HOURS)
        const timeInMin = getDateDifference(startDate, currentDate, TIME_HANDS.MINUTES)
        if (timeInHrs > 0) {
          time = `${timeInHrs}h`
        } else {
          time = timeInMin <= 0 ? BUTTON_TEXT.STARTING_SOON : `${timeInMin}m`
          alreadyStarted = timeInMin <= 0
        }
      }
    }
    return {
      buttonStyle: { backgroundColor: 'none', borderWidth: 1, borderColor: isDark ? colors.palette.whiteEA : colors.palette.black },
      textStyle: { color: isDark ? colors.palette.whiteEA : colors.palette.black },
      text: alreadyStarted ? time : `Starts in ${time}`,
      arrowStyle: { borderColor: isDark ? colors.palette.whiteEA : colors.palette.black },
      isAfterStartTime,
    }
  }
}

export const LeaderboardTournamentListItem = ({ item, listType }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const {
    buttonStyle = {},
    textStyle = {},
    text,
    arrowStyle = {},
    isIntervalActive = false,
    finished = false,
    isAfterStartTime,
  } = getLeaderboardTournamentDetails(item, isDark)

  const onPress = () => {
    store.LeaderboardStore.setHeaderOnClick(item.id)
    store.LeaderboardStore.updateLeaderboardTypeDetails(listType)
    navigation.navigate('LeaderboardInfo', {
      gameType: listType,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime
    })
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemSubContainer}>
        <CustomImage source={{ uri: item.imageUrl }} style={styles.CardImage} resizeMode={'contain'}/>
        <View style={styles.ContentContainer}>
          <Text style={styles.TournamentName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.CardSubText} numberOfLines={2}>Play and win</Text>
          <View style={styles.PriceContainer}>
            <CustomImage source={images['image_small_cup_icon']}
              style={styles.SmallCupIcon}
              resizeMode={'contain'} />
            <Text style={styles.PrizePoolText}>
              {'\u20B9'} {convertNumberToCommasKLC(item.prizePool, true, false)}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.FooterContainer}>
        <CustomImage source={images['image_calendar']} style={styles.CalendarIcon} />
        <Text style={styles.Date}>
          {formatDate(item.startDate, DATE_FORMAT.L_L)} - {formatDate(item.endDate, DATE_FORMAT.L_L)}
        </Text>
        <View style={[styles.ActiveTextContainer, buttonStyle]}>
          <Text style={[styles.ActiveText, textStyle]}>{text}</Text>
          <View style={styles.ArrowWrapper}>
            <View style={[styles.Arrow, arrowStyle]} />
          </View>
        </View>
      </View>
    </CardView>
  )
}
export const LeaderboardTournamentList = ({ listData, listType }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const listEmptyComponent = useCallback(
    () => (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noLeaderboardAvailableHeading`)}
        detail={translate(`emptyStateMessages.noLeaderboardAvailable`)}
        lottieSource={images['image_no_leaderboard']}
        isLottie={false}
        isImage={true}
        actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: listType === LeaderboardGameType.Cash ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
            title: 'Promotions',
          })
        }}
      />
    ),
    [],
  )

  const renderItem = useRef(({ item }) => {
    return <LeaderboardTournamentListItem item={item} listType={listType} />
  }).current

  return (
    <FlatList
      contentContainerStyle={styles.PB}
      data={listData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmptyComponent}
    />
  )
}
