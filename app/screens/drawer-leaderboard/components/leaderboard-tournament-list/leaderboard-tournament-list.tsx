import React, { useCallback, useRef } from 'react'
import { FlatList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView, CustomImage, GenericErrorLottie } from '@components'
import {
  convertNumberToCommasKLC,
  DATE_FORMAT,
  getCountDownTime,
  getFormattedDate,
  getMomentDateFormat,
  images,
} from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { colors, fonts, useTheme } from '@theme'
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
  const currentTime = moment(moment().format('HH:mm:ss'), 'HH:mm:ss')
  const currentDate = moment(new Date()).utc(true)
  const startDate = moment(new Date(`${item.startDate} ${item.startTime}`))
  const isAfterStartTime = currentDate.isAfter(startDate)
  const endDate = moment(new Date(`${item.endDate} ${item.endTime}`))
  const isAfterEndTime = currentDate.isAfter(endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals.map(i => {
      const _startTime = moment(i.startTime, 'HH:mm:ss')
      const _endTime = moment(i.endTime, 'HH:mm:ss')
      const inBetweenInterval = currentTime.isBetween(_startTime, _endTime)
      const diff = _startTime.diff(currentTime, 'seconds')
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
      const startTime = moment(leaderboardStartTime, 'HH:mm:ss')
      const _time = startTime.diff(currentTime, 'hours')
      if (_time === 0) {
        const timeInMin = startTime.diff(currentTime, 'minutes')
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
        const timeInHrs = startDate.diff(currentDate, 'hours')
        const timeInMin = startDate.diff(currentDate, 'minutes')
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


export const LeaderboardTournamentListItem = ({ item, listType, promotionType }) => {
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
    <CardView
      style={{
        paddingTop: 16,
        paddingHorizontal: 0,
        marginHorizontal: 16,
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: colors.cardViewBackgroundColor,
      }}
      isTouchable={true}
      onPress={onPress}
    >
      <View style={{ flexDirection: 'row' }}>
        <CustomImage source={images['tournament-card-icon']} style={styles.CardImage} />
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
          {getMomentDateFormat(item.startDate, DATE_FORMAT.L_L)} - {getMomentDateFormat(item.endDate, DATE_FORMAT.L_L)}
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
export const LeaderboardTournamentList = ({ listData, listType, promotionType }) => {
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
    return <LeaderboardTournamentListItem item={item} listType={listType} promotionType={promotionType} />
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
