import React, { useCallback, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, GenericErrorLottie } from '@components'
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
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { LeaderboardGameType } from '@constants'

import { CurrentPromotion } from '../current-promotion'
import { makeStyles } from './leaderboard-tournament-list-styles'
import { useStores } from '@models'
import { Lotties } from '@assets'

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon'
}

const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

const getLeaderboardTournamentDetails = (item, isDark) => {
  const currentTime = getDateInUTC(formatDate(null, DATE_FORMAT.HH_mm_ss), false, DATE_FORMAT.HH_mm_ss)
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item.startDate} ${item.startTime}`))
  const isAfterStartTime = checkIsAfter(currentDate, startDate)
  const endDate = getDateInUTC(new Date(`${item.endDate} ${item.endTime}`))
  const isAfterEndTime = checkIsAfter(currentDate, endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals?.map((i) => {
      const _startTime = getDateInUTC(i.startTime, null, DATE_FORMAT.HH_mm_ss)
      const _endTime = getDateInUTC(i.endTime, null, DATE_FORMAT.HH_mm_ss)
      const inBetweenInterval = checkDateInBetween(_startTime, _endTime, currentTime)
      const diff = getDateDifference(_startTime, currentTime, TIME_HANDS.SECONDS)
      const isActive = !isAfterEndTime && isAfterStartTime && (diff === 0 || inBetweenInterval)
      return { diff, isActive, startTime: i.startTime }
    }) || []
  const isIntervalActive = intervalInfo.filter((i) => i.isActive).length > 0
  const startTimeForNextInterval = intervalInfo
    .filter((i) => i.diff > 0)
    .reduce((prev, curr) => (prev?.diff < curr?.diff ? prev : curr), null)

  if (item.isActive || isIntervalActive) {
    const endDate = Date.now() + (item.startTime > item.endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${item.endTime}`)

    return {
      text: BUTTON_TEXT.ACTIVE,
      isIntervalActive,
      isAfterStartTime,
      countDownTime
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
      const leaderboardStartTime = startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
      const startTime = getDateInUTC(leaderboardStartTime, null, DATE_FORMAT.HH_mm_ss)
      const _time = getDateDifference(startTime, currentTime, TIME_HANDS.HOURS)
      if (_time === 0) {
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
      isAfterStartTime
    }
  }
}

export const LeaderboardTournamentListItem = ({ item, listType, index }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()

  const {
    buttonStyle = {},
    textStyle = {},
    text,
    arrowStyle = {},
    isIntervalActive = false,
    finished = false,
    isAfterStartTime
  } = getLeaderboardTournamentDetails(item, isDark)

  const onPress = () => {
    navigation.navigate('LeaderboardInfo', {
      gameType: listType,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime,
      groupId: item.id,
      selectedPromotionIndex: index
    })
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemSubContainer}>
        <CustomImage source={{ uri: item.imageUrl }} style={styles.CardImage} contentFit={'contain'} />
        <View style={styles.ContentContainer}>
          <CustomText style={styles.TournamentName} numberOfLines={1}>
            {item.name}
          </CustomText>
          <CustomText style={styles.CardSubText} numberOfLines={2}>
            {item.description}
          </CustomText>
          <View style={styles.PriceContainer}>
            <CustomImage source={images.image_small_cup_icon} style={styles.SmallCupIcon} contentFit={'contain'} />
            <CustomText style={styles.PrizePoolText}>
              {'\u20B9'} {convertNumberToCommasKLC(item.prizePool, true, false)}
            </CustomText>
          </View>
        </View>
      </View>
      <View style={styles.FooterContainer}>
        <CustomImage source={images.image_calendar} style={styles.CalendarIcon} />
        <CustomText style={styles.Date}>
          {formatDate(item.startDate, DATE_FORMAT.L_L)} - {formatDate(item.endDate, DATE_FORMAT.L_L)}
        </CustomText>
        <View style={[styles.ActiveTextContainer, buttonStyle]}>
          <CustomText style={[styles.ActiveText, textStyle]}>{text}</CustomText>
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
  const store = useStores()

  const listEmptyComponent = useCallback(
    () => (
      <GenericErrorLottie
        title={translate('emptyStateMessages.noLeaderboardAvailableHeading')}
        detail={translate('emptyStateMessages.noLeaderboardAvailable')}
        lottieSource={Lotties.LeaderboardNotStarted}
        isLottie={true}
        actionText={translate('emptyStateMessages.noTourneyLeaderboardAvailableActionText')}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: listType === LeaderboardGameType.CashLeaderboard ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
            title: 'Promotions'
          })
        }}
        containerStyle={styles.EmptyContainer}
      />
    ),
    []
  )

  const onPress = (item, index) => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_TOURNAMENT_DASHBOARD_CLICKED, store.AuthStore, { leaderboard_name: item.name }, true)
    const { text, isIntervalActive = false, finished = false, isAfterStartTime } = getLeaderboardTournamentDetails(item, isDark)
    if (item?.pointCriteria === 'npc_points') {
      store.NPCStore.updateNpcLeaderboardId(item?.leaderboards[0]?.id)
      navigation.navigate('NpcLeaderboard')
      return
    }
    if (item?.pointCriteria === 'poy_points') {
      navigation.navigate('PoyLeaderboardInfo')
      return
    }
    navigation.navigate('LeaderboardInfo', {
      gameType: listType,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime,
      groupId: item.id,
      stakesGroup: 'high',
      selectedPromotionIndex: index
    })
  }

  const renderItem = useRef(({ item, index }) => (
    <CurrentPromotion
      title={item.name}
      subTitle={'Play and win'}
      icon={item.imageUrl}
      prize={item.prizePool}
      onPress={() => onPress(item, index)}
      containerStyle={styles.LeaderboardContainer}
    />
  )).current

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
