import React, { useCallback, useEffect, useRef } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomGradient, CustomImage, CustomText, GenericErrorLottie, Icon } from '@components'
import {
  checkDateInBetween,
  checkIsAfter,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  getCountDownTime,
  getDateDifference,
  getDateFromTime,
  getDateInUTC,
  getFormattedDate,
  images,
  TIME_HANDS,
} from '@utils'
import { colors, useTheme } from '@theme'
import { LeaderboardGameType } from '@constants'

import SmallCupIcon from '../../assets/small-cup-icon.svg'
// import { makeStyles } from './leaderboard-list.styles'
import { makeStyles } from './index.styles'
import Animated, { SlideInLeft, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'

const gameTypeBadge = {
  texas: {
    backgroundColor: colors.palette.blue04,
  },
  plo: {
    backgroundColor: colors.palette.redA80,
  },
}

enum GAME_VARIANT {
  texas = `HOLD'EM`,
  plo = 'PLO 4/5/6',
}

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon',
}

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

export const LeaderboardListItem = React.memo(
  ({ item, listType, promotionType, selectedPromotionIndex }: any) => {
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const position = useSharedValue(150)

    const navigation = useNavigation()

    const {
      buttonStyle = {},
      textStyle = {},
      text,
      arrowStyle = {},
      isIntervalActive = false,
      finished = false,
      isAfterStartTime,
      countDownTime,
    } = getLeaderboardDetails(item, isDark)

    const gameTypeStrip = {
      texas: {
        backgroundColor: isDark ? colors.palette.blueFF40 : colors.palette.blueF4,
      },
      plo: {
        backgroundColor: isDark ? colors.palette.red52 : colors.palette.redFFF,
      },
    }

    const stats = [
      {
        title: 'My Winnings',
        icon: 'image_cash',
        value: convertNumberToCommasKLC(item?.userData?.winnings || 0, false, true),
      },
      promotionType === 'lic'
        ? {
            title: 'My Score',
            icon: 'image_coin_stack_icon',
            value: item?.userData?.score || 'N/R',
          }
        : {
            title: 'My Coins',
            icon: 'image_coin_stack_icon',
            value: convertNumberToCommasKLC(item?.userData?.coins || 0, false, true),
          },
      {
        title: 'My Rank',
        icon: 'image_rank_icon',
        value: item?.userData?.rank || 'N/R',
      },
    ]

    const onPress = () => {
      navigation.navigate('LeaderboardInfo', {
        gameType: listType,
        promotionType,
        selectedPromotionIndex,
        groupId: item.id,
        startingIn: text,
        isIntervalActive,
        leaderBoardFinished: finished,
        isAfterStartTime,
      })
    }

    const animatedRight = useAnimatedStyle(() => {
      return {
        right: position.value,
        position: 'absolute',
        height: 90,
        width: position.value === 150 ? '0%' : '50%',
        backgroundColor: 'green',
        borderRadius: 10,
      }
    })

    return (
      <CardView
        style={[
          //   styles.CardContainer,
          { flexDirection: 'row', marginHorizontal: 16, marginVertical: 8, borderRadius: 10 },
          //   listType === LeaderboardGameType.TournamentLeaderboard && styles.TournamentCardContainer,
        ]}
        isTouchable={true}
        onPress={onPress}
      >
        <Animated.View style={animatedRight}>
          {text === BUTTON_TEXT.ACTIVE && (
            <View style={[styles.StopWatchContainer]}>
              <Icon name={'stopwatch'} color={colors.palette.white} size={15} />
              <CustomText style={styles.CountDown}>Ends in {countDownTime}</CustomText>
            </View>
          )}
          {text === BUTTON_TEXT.ACTIVE && (
            <CustomGradient
              colors={['#000000', '#CE3E10', '#CE3E10']}
              //   colors={[colors.palette.redD7, colors.palette.redE4, colors.palette.redA80]}
              useAngle={true}
              angle={90}
              style={[styles.rankContainer]}
            >
              <CustomText style={styles.StatDescriptionText}>{stats[2].title}</CustomText>
              <View style={styles.StatDataWrapper}>
                <CustomImage style={styles.StatIcon} source={images[stats[2].icon]} />
                <CustomText style={styles.StatText}>{convertNumberToCommasKLC(stats[2].value, false, true)}</CustomText>
              </View>
            </CustomGradient>
          )}
          <View style={[styles.ActiveTextContainer, buttonStyle]}>
            <CustomText style={[styles.ActiveText, textStyle]}>{text}</CustomText>
            <View style={styles.ArrowWrapper}>
              <View style={[styles.Arrow, arrowStyle]} />
            </View>
          </View>
        </Animated.View>
        <Animated.View
          entering={SlideInLeft.duration(1000).withCallback(() => {
            'worklet'
            position.value = withTiming(0, { duration: 300 })
          })}
          style={{
            width: '70%',
            borderRadius: 10,
            borderBottomRightRadius: 0,
            borderBottomColor: colors.palette.black18,
            borderBottomWidth: 90,
            borderRightWidth: 40,
            borderRightColor: 'rgba(255, 0, 0, 0.05)',
          }}
        >
          {text === BUTTON_TEXT.ACTIVE && (
            <View style={styles.InfoContainer}>
              {stats.slice(0, 2).map((info, index) => (
                <View key={`state-${index}`}>
                  <CustomText style={[styles.StatDescriptionText, { color: colors.palette.greyBDB }]}>{info.title}</CustomText>
                  <View style={styles.StatDataWrapper}>
                    <CustomImage style={styles.StatIcon} source={images[info.icon]} />
                    <CustomText style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</CustomText>
                  </View>
                </View>
              ))}
            </View>
          )}
        </Animated.View>
        <CustomGradient colors={['#3A4650', '#1B242B']} useAngle={true} angle={90} style={styles.CashItemContainer}>
          <View style={{ backgroundColor: '#4F5E6B', borderRadius: 10 }}>
            <SmallCupIcon />
          </View>
          <CustomText style={[styles.ValueText, styles.PrizeText]}>
            {` \u20B9 ${convertNumberToCommasKLC(item.prizePool, true, false)}`}
          </CustomText>
        </CustomGradient>
      </CardView>
    )
    return (
      <CardView
        style={[styles.CardContainer, listType === LeaderboardGameType.TournamentLeaderboard && styles.TournamentCardContainer]}
        isTouchable={true}
        onPress={onPress}
      >
        {item.userData?.motivation_text ? (
          <View style={styles.MotivationTextContainer}>
            <CustomText style={styles.MotivationText} numberOfLines={1}>
              {item.userData?.motivation_text}
            </CustomText>
          </View>
        ) : null}
        <CustomText style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>
          {item.name}
        </CustomText>

        <View style={styles.DescriptionContainer}>
          <CustomText style={styles.Description} numberOfLines={2}>
            {item.description}
          </CustomText>

          {text === BUTTON_TEXT.ACTIVE && (
            <View style={styles.StopWatchContainer}>
              <Icon name={'stopwatch'} color={colors.palette.redA80} size={15} />
              <CustomText style={styles.CountDown}>Ends in {countDownTime}</CustomText>
            </View>
          )}
        </View>
        {text === BUTTON_TEXT.ACTIVE && (
          <View style={styles.InfoContainer}>
            {stats.map((info, index) => (
              <View key={`state-${index}`}>
                <CustomText style={styles.StatDescriptionText}>{info.title}</CustomText>
                <View style={styles.StatDataWrapper}>
                  <CustomImage style={styles.StatIcon} source={images[info.icon]} />
                  <CustomText style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</CustomText>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={[styles.CashValueContainer, gameTypeStrip[item.gameType]]}>
          <View style={styles.CashItemContainer}>
            <SmallCupIcon />
            <CustomText style={[styles.ValueText, styles.PrizeText]}>
              {`\u20B9 ${convertNumberToCommasKLC(item.prizePool, true, false)}`}
            </CustomText>
          </View>
          <View style={styles.CashItemContainer}>
            <Icon name={'player-icon'} color={colors.palette.greyA2} />
            <CustomText style={styles.ValueText}> {item.paidPlaces}</CustomText>
          </View>
          <View style={[styles.ActiveTextContainer, buttonStyle]}>
            <CustomText style={[styles.ActiveText, textStyle]}>{text}</CustomText>
            <View style={styles.ArrowWrapper}>
              <View style={[styles.Arrow, arrowStyle]} />
            </View>
          </View>
        </View>
        {listType === LeaderboardGameType.CashLeaderboard &&
          (item.gameType === 'plo' ? (
            <CustomGradient
              colors={[colors.palette.redD7, colors.palette.redE4, colors.palette.redA80]}
              useAngle={true}
              angle={90}
              style={[styles.GameTypeBadge, gameTypeBadge[item.gameType]]}
            >
              <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT[item.gameType]}</CustomText>
            </CustomGradient>
          ) : (
            <View style={[styles.GameTypeBadge, gameTypeBadge[item.gameType]]}>
              <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT[item.gameType]}</CustomText>
            </View>
          ))}
      </CardView>
    )
  },
  (prevProps, nextProps) => prevProps.item !== nextProps.item,
)
