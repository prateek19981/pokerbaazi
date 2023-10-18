import React from 'react'
import { View, ViewStyle } from 'react-native'
import { makeStyles } from './leaderboard-list-item.styles'

import SmallCupIcon from '../../assets/small-cup-icon.svg'
import { colors, useTheme } from '@theme'
import { CustomGradient, CustomImage, CustomPressable, CustomText, Icon, Tooltip } from '@components'
import Animated, { SlideInLeft, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import {
  checkDateInBetween,
  checkIsAfter,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  Device,
  getCountDownTime,
  getDateDifference,
  getDateFromTime,
  getDateInUTC,
  getFormattedDate,
  images,
  TIME_HANDS,
  formatDate,
  addWithDate
} from '@utils'
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'
import { STAKES_COLOR_CONFIG } from '@constants'
import { useStores } from '@models'
import { capitalize } from 'validate.js'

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

export const getDateFromTimer = (time) => {
  if (!time) return ''
  const timeValue = time.substring(0, time.length - 1)
  const unit = time?.substring(time.length - 1, time.length)
  return addWithDate(new Date(), parseInt(timeValue), unit, DATE_FORMAT.YYYY_MM_DD)
}

const transformDateTime = (inputDateTime, inputFormat, outputFormat) => {
  const dateTime = inputFormat ? getDateFromTime(inputDateTime, inputFormat) : getDateFromTime(new Date(inputDateTime))
  const roundUp =
    dateTime.minute() > 30 ? dateTime.add(1, 'hour').startOf('hour') : dateTime.startOf('minute')
  return roundUp.format(outputFormat)
}

export const getLeaderboardDetails = (item) => {
  const currentTime = getDateFromTime(null, DATE_FORMAT.HH_mm_ss)
  const currentDate = getDateInUTC(new Date(), true)
  const startDate = getDateInUTC(new Date(`${item.startDate} ${item.startTime}`), true)
  const isAfterStartTime = checkIsAfter(currentDate, startDate)
  const endDate = getDateInUTC(new Date(`${item.endDate} ${item.endTime}`), true)
  const isAfterEndTime = checkIsAfter(currentDate, endDate)
  // Calculating active interval or next interval to be started on the basis of current time
  // for handling multiple interval scenario
  const intervalInfo =
    item?.intervals?.map((i) => {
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

  const _startTime = transformDateTime(item.startTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)
  const _endTime = transformDateTime(item.endTime, DATE_FORMAT.HH_mm_ss, DATE_FORMAT.h_mm_A)
  if (item.isActive || isIntervalActive) {
    const endDate = Date.now() + (item.startTime > item.endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${item.endTime}`)
    return {
      text: BUTTON_TEXT.ACTIVE,
      isIntervalActive,
      isAfterStartTime,
      countDownTime,
      interval: _startTime + '-' + _endTime,
    }
  } else if (isAfterEndTime) {
    return {
      buttonStyle: { backgroundColor: colors.palette.redE1B },
      text: BUTTON_TEXT.FINISHED,
      finished: true,
      isAfterStartTime,
      interval: _startTime + '-' + _endTime,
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
    let leaderboardDate = ''
    const startTime = parseInt(item.startTime.slice(0, 2))
    const timeLeftUnit = time.slice(time.length - 1)
    // setting date manually for future leaderboard in case of leaderboard startTime is 12AM-2AM
    if (timeLeftUnit === 'h' && startTime >= 0 && startTime < 2) {
      const result = new Date()
      result.setDate(result.getDate() + 1)
      leaderboardDate = formatDate(result, DATE_FORMAT.YYYY_MM_DD)
    } else {
      leaderboardDate = getDateFromTimer(time || '')
    }

    return {
      buttonStyle: { backgroundColor: colors.palette.blueC9, borderWidth: 1, borderColor: colors.palette.whiteEA },
      textStyle: { color: colors.palette.whiteEA },
      text: alreadyStarted ? time : `Starts in ${time}`,
      arrowStyle: { borderColor: colors.palette.whiteEA },
      isAfterStartTime,
      interval: _startTime + '-' + _endTime,
      leaderboardDate
    }
  }
}

const ShadowMask = ({ styles }) => {
  return (
    <LinearGradient
      colors={[colors.palette.grey546, colors.palette.grey546, colors.palette.black18]}
      useAngle={true}
      angle={100}
      style={styles}
    />
  )
}

export const LeaderboardListItem = ({ item, index, listType, promotionType, selectedPromotionIndex }: any) => {
  const { name = '', prizePool = '', gameType = '', stakesGroup = 'micro', paidPlaces = '' } = item
  const { colors } = useTheme()
  const styles = makeStyles(colors, stakesGroup)

  const store = useStores()
  const { filteredStakes } = store.LeaderboardStore

  const position = useSharedValue(150)

  const navigation = useNavigation()
  const {
    text,
    isIntervalActive = false,
    finished = false,
    isAfterStartTime,
    countDownTime,
    interval,
    buttonStyle,
    leaderboardDate
  } = getLeaderboardDetails(item)

  const isVip = stakesGroup === 'vip'
  const dividerColors = isVip ? [colors.palette.yellow700, colors.palette.yellow97A, colors.palette.yellow700, colors.palette.transparent] : [colors.palette.grey331, colors.palette.grey331]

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

  const animatedRight = useAnimatedStyle(() => {
    const opacity = interpolate(position.value, [150, 0], [0, 1])
    return {
      right: position.value,
      position: 'absolute',
      height: isVip ? 141 : 140,
      width: '50%',
      borderRadius: 10,
      opacity,
      transform: [{ translateY: isVip ? -1 : 0 }]
    }
  })

  const statusContainer = {
    ...styles.ActiveTextContainer,
    backgroundColor: buttonStyle?.backgroundColor || colors.palette.green0F
  } as ViewStyle

  const onPress = () => {
    navigation.navigate('LeaderboardInfo', {
      ...item,
      gameFormat: item.gameType,
      gameType: listType,
      promotionType,
      selectedPromotionIndex,
      groupId: item.id,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime,
      stakesGroup,
      leaderboardDate
    })
  }

  return (
    <CustomPressable style={styles.CardContainer} onPress={onPress} activeOpacity={Device.OS === 'ios' ? 0.6 : 0.9}>
      {/* {Vip Border} */}
      <Animated.View entering={SlideInLeft.duration(300)} style={styles.VipBorderAnimated}>
        {isVip ? <CustomGradient colors={[colors.palette.yellow700, colors.palette.yellow97A, colors.palette.yellow700, colors.palette.transparent]} useAngle={true} angle={90} style={styles.VipGradientBorder}>
          <View style={styles.VipBorderChild}></View>
        </CustomGradient> : null }
      </Animated.View>
      {/* {Vip Border} */}

      {/* {Right View} */}
      <Animated.View style={animatedRight}>
        <CustomGradient colors={isVip ? [colors.transparent, colors.transparent] : STAKES_COLOR_CONFIG[stakesGroup].gradient} useAngle={true} angle={90} style={styles.rankContainer}>
          {isVip ? <CustomImage source={images.vip_stake_list_back} height={'130%'} width={'120%'} style={styles.VipBackDrop} /> : null }
          <View style={styles.durationInfo}>
            {/* <CustomImage source={images.image_sun} height={16} width={16}/> */}
            <CustomText style={styles.durationText}>{interval}</CustomText>
          </View>
          <CustomText style={styles.StatDescriptionText}>{stats[2].title}</CustomText>
          <View style={styles.StatDataWrapper}>
            <CustomImage style={styles.StatIcon} source={images[stats[2].icon]} />
            <CustomText style={styles.StatText}>{convertNumberToCommasKLC(stats[2].value, false, true)}</CustomText>
          </View>
        </CustomGradient>

        <View style={statusContainer}>
          <CustomText style={styles.ActiveText}>{text}</CustomText>
          <View style={styles.ArrowWrapper}>
            <View style={styles.Arrow} />
          </View>
        </View>

        {countDownTime && (
          isVip ? <CustomGradient colors={STAKES_COLOR_CONFIG[stakesGroup].gradient} useAngle={true} angle={90} style={styles.StopWatchContainer}>
          <Icon name="stopwatch" color={colors.palette.black} size={15} />
          <CustomText style={styles.VipCountDown}>Ends in {countDownTime}</CustomText>
      </CustomGradient> : <View style={styles.StopWatchContainer}>
      <Icon name="stopwatch" color={colors.palette.white} size={15} />
      <CustomText style={styles.CountDown}>Ends in {countDownTime}</CustomText>
    </View>
        )}
      </Animated.View>
      {/* {Right View} */}

      {/* {Left View} */}
      <Animated.View
        entering={SlideInLeft.duration(300).withCallback(() => {
          'worklet'
          position.value = withTiming(0, { duration: 200 })
        })}
        style={styles.innerContainer1}
      >
        <View style={styles.TitleContainer}>
          <CustomText style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>
            {(gameType.toLowerCase() === 'texas' ? "Hold'em" : 'PLO') + " (" + capitalize(isVip ? stakesGroup.toUpperCase() : stakesGroup) + ")  "}
          </CustomText>
          <Tooltip
            skipAndroidStatusBar={true}
            backgroundColor={colors.palette.white}
            overlayColor={colors.palette.transparent}
            popover={<CustomText>{`${capitalize(stakesGroup)} ${filteredStakes[stakesGroup]}`}</CustomText>}
            >
            <View hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
              <Icon name="info-icon-big" color={colors.palette.gre7A7} size={14} style={styles.TooltipIcon} />
            </View>
          </Tooltip>
          <CustomGradient colors={dividerColors} useAngle={true} angle={90} style={isVip ? styles.VipTitleBottomBorder : styles.TitleBottomBorder}></CustomGradient>
        </View>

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

        <CustomGradient colors={[colors.palette.transparent, colors.palette.white + '10', colors.palette.gold6F + '1A']} style={styles.paidPlacesContainer} useAngle={true} angle={90}>
          <View style={styles.RupeeContainer}>
            <CustomText style={styles.RupeeText}>{`\u20B9 `}</CustomText>
          </View>
          <CustomImage source={images['image_gold_person']} resizeMode='contain' height={12} width={20}/>
          <CustomText style={styles.PaidPlacesText}>{paidPlaces}</CustomText>
        </CustomGradient>

        <CustomGradient colors={[colors.palette.grey650, colors.palette.grey42B]} useAngle={true} angle={90} style={styles.CashItemContainer}>
          <View style={styles.SmallCupContainer}>
            <SmallCupIcon />
          </View>
          <CustomText style={[styles.ValueText, styles.PrizeText]}>{` \u20B9 ${convertNumberToCommasKLC(
            prizePool,
            true,
            false,
          )}`}</CustomText>
        </CustomGradient>

        {gameType === 'plo' ? (
        <CustomGradient
          colors={[colors.palette.redD7, colors.palette.redE4, colors.palette.redA80]}
          useAngle={true}
          angle={90}
          style={[styles.GameTypeBadge, gameTypeBadge['plo']]}
        >
          <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT['plo']}</CustomText>
        </CustomGradient>) : (
        <View style={[styles.GameTypeBadge, gameTypeBadge['texas']]}>
          <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT['texas']}</CustomText>
        </View>)}
      </Animated.View>
      {/* {Left View} */}

    </CustomPressable>
  )
}
