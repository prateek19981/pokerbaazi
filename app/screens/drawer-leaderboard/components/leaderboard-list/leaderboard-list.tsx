import React, { useCallback, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'

import { CustomFlashList, GenericErrorLottie } from '@components'
import {
  checkDateInBetween,
  checkIsAfter,
  DATE_FORMAT,
  getCountDownTime,
  getDateDifference,
  getDateFromTime,
  getDateInUTC,
  getFormattedDate,
  images,
  RefreshControl,
  TIME_HANDS,
} from '@utils'
import { translate } from '@translate'
import { colors, useTheme } from '@theme'
import { config } from '@config'
import { LeaderboardGameType } from '@constants'

import { makeStyles } from './leaderboard-list.styles'

import { MyLeaderboardListItem } from '../my-leaderboard-list-item'

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon',
}

const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

export const getLeaderboardDetails = (item, isDark) => {
  const currentTime = getDateFromTime(null, DATE_FORMAT.HH_mm_ss)
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item.startDate} ${item.startTime}`), true)
  const isAfterStartTime = checkIsAfter(currentDate, startDate)
  const endDate = getDateInUTC(new Date(`${item.endDate} ${item.endTime}`), true)
  const isAfterEndTime = checkIsAfter(currentDate, endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals.map((i) => {
      const _startTime = getDateFromTime(i.startTime, DATE_FORMAT.HH_mm_ss)
      const _endTime = getDateFromTime(i.endTime, DATE_FORMAT.HH_mm_ss)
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
      countDownTime,
    }
  } else if (isAfterEndTime) {
    return {
      buttonStyle: { backgroundColor: colors.palette.redC5 },
      text: BUTTON_TEXT.FINISHED,
      finished: true,
      isAfterStartTime,
    }
  } else {
    let time
    let alreadyStarted = false
    if (new Date(item?.startDate) < new Date()) {
      const leaderboardStartTime = startTimeForNextInterval?.startTime || (item.intervals?.[0]?.startTime ?? item.startTime)
      const startTime = getDateFromTime(leaderboardStartTime, DATE_FORMAT.HH_mm_ss)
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

export const LeaderboardList = ({ listData, listType, promotionType, selectedPromotionIndex, onRefresh, emptyComponent }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const listEmptyComponent = useCallback(
    () => (
      !emptyComponent ? <GenericErrorLottie
        title={translate(`emptyStateMessages.noLeaderboardAvailableHeading`)}
        detail={translate(`emptyStateMessages.noLeaderboardAvailable`)}
        lottieSource={images['image_no_leaderboard']}
        isLottie={false}
        isImage={true}
        actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: listType === LeaderboardGameType.CashLeaderboard ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
            title: 'Promotions',
          })
        }}
      /> : emptyComponent()
    ),
    [],
  )

  const renderItem = useRef(({ item, index }) => {
    return (
      <MyLeaderboardListItem
        item={item}
        listType={listType}
        promotionType={promotionType}
        selectedPromotionIndex={selectedPromotionIndex}
        index={index}
      />
    )
  }).current

  return (
    <CustomFlashList
      contentContainerStyle={styles.PB}
      data={listData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmptyComponent}
      estimatedItemSize={140}
      refreshControl={onRefresh && <RefreshControl refreshing={false} onRefresh={onRefresh} />}
    />
  )
}
