import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ColorValue, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Reanimated, { useAnimatedStyle, useSharedValue, interpolate, runOnJS } from 'react-native-reanimated'

import { CircularProgress, CustomFastText, CustomImage, CustomImageBackground, CustomLinearGradient, CustomTouchableOpacity, GradientText } from '@components'
import { AppHaptics, Device, getCountDownTime, images, TRACK_EVENTS, trackEventCleverTap, animateTiming } from '@utils'
import { Logger, PubSubService, PUSHER_EVENT_CONSTANTS } from '@services'
import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { ACTIVE_AVATAR, LEADERBOARD_TABS } from '@constants'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'

import { ErrorHandler } from '../../../../../services/error-handler'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { styles, TABLE_LEADERBOARD_BUTTON_SIZE, UP_DOWN_ARROW_HEIGHT } from './table-leaderboard-button.styles'

interface TableTopUpProps {
  table: PokerTableType
  sharedComponents: SharedComponentsRef
}

type NudeType = {
  title: string,
  subTitle: string,
  titleColor?: ColorValue
  subTitleColor?: ColorValue
  subTitleGradient?: ColorValue[]
} | null

const TOP_RANKS = [1, 2, 3]

const TEXT_COLORS = {
  DEFAULT: colors.palette.yellowPC,
  YELLOW: colors.palette.yellow533,
  ORANGE: colors.palette.orangeC3E,
  RED: colors.palette.red4C,
  WHITE: colors.palette.white,
  GREEN: colors.palette.greenA95,
  SILVER: colors.palette.grey145,
  BRONZE: colors.palette.yellow821
}

const NUDGE_ANIMATION_TIMELINE = {
  INIT: 0,
  SHOW: 300,
  HIDE: 3700,
  RESET: 4000,
}

const Nudge = ({ data, onAnimationComplete }) => {

  const { title, titleColor, subTitle, subTitleColor, subTitleGradient } = data
  const animatedNudgeValue = useSharedValue(0)

  const animatedNudgeStyle = useAnimatedStyle(() => {
    const titleLength = Math.max(title?.length || 0, 12)
    const width = (Math.max((titleLength * 5), 50) + 30) * Device.tableScale
    return {
      width: interpolate(animatedNudgeValue.value, [NUDGE_ANIMATION_TIMELINE.INIT, NUDGE_ANIMATION_TIMELINE.SHOW, NUDGE_ANIMATION_TIMELINE.HIDE, NUDGE_ANIMATION_TIMELINE.RESET], [0, width, width, 0]),
      opacity: interpolate(animatedNudgeValue.value, [NUDGE_ANIMATION_TIMELINE.INIT, NUDGE_ANIMATION_TIMELINE.SHOW, NUDGE_ANIMATION_TIMELINE.HIDE, NUDGE_ANIMATION_TIMELINE.RESET], [0, 1, 1, 0]),
    }
  }, [])

  useEffect(() => {
    if (data) {
      animatedNudgeValue.value = NUDGE_ANIMATION_TIMELINE.INIT
      animateTiming(animatedNudgeValue, NUDGE_ANIMATION_TIMELINE.RESET, {duration: NUDGE_ANIMATION_TIMELINE.RESET}, onAnimationComplete ? () => runOnJS(onAnimationComplete)() : undefined)
    } else {
      animatedNudgeValue.value = NUDGE_ANIMATION_TIMELINE.INIT
    }
  }, [data])

  return (
    <Reanimated.View style={[styles.NudgeContainer, animatedNudgeStyle]}>
      <CustomLinearGradient style={styles.TimeInnerContainer} colors={['#183848', '#0B0B0C']} useAngle={true} angle={90}>
        {title ? <CustomFastText style={[styles.TimeText, titleColor ? { color: titleColor } : {}]} numberOfLines={1}>{title}</CustomFastText> : null}
        {subTitle ? (
          subTitleGradient ? (
            <GradientText gradientColors={subTitleGradient} angle={-90} style={styles.WinnerRankText} numberOfLines={1}>{subTitle}</GradientText>
          ) : (
            <CustomFastText style={[styles.TimeTextSecondary, subTitleColor ? { color: subTitleColor } : {}]} numberOfLines={1}>{subTitle}</CustomFastText>
          )
        ): null}
      </CustomLinearGradient>
    </Reanimated.View>
  )
}

const AVATAR_ANIMATION_TIMELINE = {
  INIT: 0,
  SHOW: 200,
  HIDE: 3800,
  RESET: 4000,
}

const Avatar = ({ data, onAnimationComplete }) => {

  const { activeAvatar, avatarImg, avatarExternalImage } = data?.avatarDetails || {}
  const winnerImage = activeAvatar === ACTIVE_AVATAR.INTERNAL ? getAvatarImage(getAvatarIcon(avatarImg)) : { uri: avatarExternalImage }

  const animatedWinnerAvatar = useSharedValue(0, true)

  const animatedWinnerAvatarStyle = useAnimatedStyle(() => {
    const value= interpolate(animatedWinnerAvatar.value, [AVATAR_ANIMATION_TIMELINE.INIT, AVATAR_ANIMATION_TIMELINE.SHOW, AVATAR_ANIMATION_TIMELINE.HIDE, AVATAR_ANIMATION_TIMELINE.RESET], [0,1, 1, 0])
    return {
      transform: [{ scale: value }],
      opacity: value
    }
  })

  useEffect(() => {
    if (data) {
      animatedWinnerAvatar.value = AVATAR_ANIMATION_TIMELINE.INIT
      animateTiming(animatedWinnerAvatar, AVATAR_ANIMATION_TIMELINE.RESET, {duration: AVATAR_ANIMATION_TIMELINE.RESET}, onAnimationComplete ? () => runOnJS(onAnimationComplete)() : undefined)
    } else {
      animatedWinnerAvatar.value = AVATAR_ANIMATION_TIMELINE.INIT
    }
  }, [data])

  if (data) {
    return (
      <Reanimated.View style={[styles.WinnerContainer, animatedWinnerAvatarStyle]}>
        <CustomImage source={winnerImage} style={styles.LeaderboardEmptyIcon} resizeMode={'contain'} />
        <CustomImage source={getImage('avatar_ring_rank_1')} style={styles.WinnerRankImage} resizeMode={'contain'} />
      </Reanimated.View>
    )
  }
  return null
}

export const TableLeaderboardButton = observer((props: TableTopUpProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const { table, sharedComponents } = props

  const userId = store.AuthStore.userId
  const { lbWinnerData, lbCurrentRank, leaderboardData } = table
  const { gameState } = table.c
  const { leaderboardConfig } = store.AppStaticConfigStore

  const circleRef = useRef<any>(null)
  const tableButtonAnimationTimestamp = useRef(0)
  const previousRank = useRef<number>(0)
  const timeout = useRef<any>(null)
  const interval = useRef({ startTime: 0, endTime: 0, remainingTime: '', shouldAnimate: true })

  const prevRankBackgroundScale = useSharedValue(1, true)
  const currRankBackgroundScale = useSharedValue(0, true)
  const translatePrevRankStar = useSharedValue(0, true)
  const translateCurrRankStar = useSharedValue(1, true)
  const translatePrevRankPodium = useSharedValue(0, true)
  const translateCurrRankPodium = useSharedValue(1, true)
  const scaleEmptyButton = useSharedValue(1, true)
  const progressOpacity = useSharedValue(1, true)
  const glowingButton = useSharedValue(0, true)
  const downwardArrows = useSharedValue(0, true)
  const upwardArrows = useSharedValue(0, true)
  const updatedRank = useSharedValue(0, true)

  const [remainingTimeLabel, setRemainingTimeLabel] = useState('')
  const [lbWinner, setLbWinner] = useState<LeaderboardUserType | null>(null)
  const [previousRankState, setPreviousRank] = useState<number>(0)
  const [nudgeData, setNudgeData] = useState<NudeType>(null)

  const isRankDecreased = !!(lbCurrentRank && previousRank.current && ((lbCurrentRank - previousRank.current) > leaderboardConfig.lbRankDelta))
  const isRankIncreased = !!(lbCurrentRank && previousRank.current && ((previousRank.current - lbCurrentRank) > leaderboardConfig.lbRankDelta))

  const progressRingColor = useMemo(() => {

    const inTopRanking = TOP_RANKS.includes(lbCurrentRank)
    const inPlaidPlace = leaderboardData && lbCurrentRank <= leaderboardData?.paidPlaces && previousRank.current > leaderboardData?.paidPlaces

    if (inPlaidPlace && !inTopRanking) {
      return TEXT_COLORS.WHITE
    } else if (isRankIncreased) {
      return TEXT_COLORS.GREEN
    } else if (isRankDecreased) {
      return TEXT_COLORS.RED
    } else if (remainingTimeLabel === '15m') {
      return TEXT_COLORS.ORANGE
    } else if (remainingTimeLabel === '5m') {
      return TEXT_COLORS.RED
    } else if (lbCurrentRank === 2) {
      return TEXT_COLORS.SILVER
    } else if (lbCurrentRank === 3) {
      return TEXT_COLORS.BRONZE
    }

    return TEXT_COLORS.DEFAULT

  }, [lbCurrentRank, previousRankState, remainingTimeLabel, isRankIncreased, isRankDecreased])

  const animatedPrevRankBackground = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: interpolate(prevRankBackgroundScale.value, [0, 1], [0, previousRankState > 3 ? 1 : 0]) },
        { translateY: interpolate(prevRankBackgroundScale.value, [1, 0], [0, -5]) }
      ]
    }
  })

  const animatedCurrRankBackground = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: interpolate(currRankBackgroundScale.value, [0, 1], [0, lbCurrentRank > 3 ? 1 : 0]) },
        { translateY: interpolate(currRankBackgroundScale.value, [1, 0], [0, -5]) }
      ]
    }
  })

  const animatedPrevRankStar = useAnimatedStyle(() => {
    const defaultPrevRankValue = !previousRankState || previousRankState > 3 || previousRankState === 0
    const scaleValue = defaultPrevRankValue ? 0.4 : 1
    return {
      top: (defaultPrevRankValue ? 0 : -7) * Device.tableScale,
      transform: [{ scale: interpolate(translatePrevRankStar.value, [0, 1], [scaleValue, 0]) }]
    }
  })

  const animatedCurrentRankStar = useAnimatedStyle(() => {
    const defaultCurrRankValue = !lbCurrentRank || lbCurrentRank > 3 || lbCurrentRank === 0
    const scaleValue = defaultCurrRankValue ? 0.4 : 1
    return {
      top: (defaultCurrRankValue ? 0 : -7) * Device.tableScale,
      transform: [{ scale: interpolate(translateCurrRankStar.value, [0, 1], [scaleValue, 0]) }]
    }
  })

  const animatedPrevRankLeaderboardIcon = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: interpolate(translatePrevRankPodium.value, [0, 1], [0, 30]) }]
    }
  })

  const animatedCurrRankLeaderboardIcon = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: interpolate(translateCurrRankPodium.value, [0, 1], [0, 30]) }]
    }
  })

  const animatedEmptyButton = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleEmptyButton.value }],
      opacity: scaleEmptyButton.value
    }
  })

  const animatedLeaderBoardContainer = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleEmptyButton.value }]
    }
  })

  const animatedGlowingButton = useAnimatedStyle(() => {
    return {
      transform: [{ scale: interpolate(glowingButton.value, [0, 1, 2], [1, 1, 1.3]) }],
      opacity: interpolate(glowingButton.value, [0, 1, 2], [0, 1, 1])
    }
  })

  const animatedProgressOpacity = useAnimatedStyle(() => {
    return { opacity: progressOpacity.value }
  })

  const animatedUpwardArrows = useAnimatedStyle(() => {
    return {
      transform: [{
        translateY: interpolate(
          upwardArrows.value,
          [0, 0.4, 0.8, 1],
          [0, -UP_DOWN_ARROW_HEIGHT / 4, -UP_DOWN_ARROW_HEIGHT, -UP_DOWN_ARROW_HEIGHT * 1.3]
        )
      }],
      opacity: 1
    }
  })

  const animatedDownwardArrows = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            downwardArrows.value,
            [0, 0.4, 0.8, 1],
            [0, TABLE_LEADERBOARD_BUTTON_SIZE * 1.1, UP_DOWN_ARROW_HEIGHT + TABLE_LEADERBOARD_BUTTON_SIZE / 1.8, UP_DOWN_ARROW_HEIGHT * 1.4]
          )
        }
      ],
      opacity: interpolate(downwardArrows.value, [0, 0.4, 0.8, 1], [0, 1, 1, 0])
    }
  })

  const animatedRanking = useAnimatedStyle(() => {
    return {
      transform: [{ scale: interpolate(updatedRank.value, [0, 0.3, 1], [0, 1, 1]) }],
      opacity: interpolate(updatedRank.value, [0, 0.3, 1], [0, 1, 1])
    }
  })

  const getCurrentRankImage = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          podiumImageName: 'image_table_leaderboard_icon_golden',
          rankImageName: 'leaderboard_rank_1'
        }
      case 2:
        return {
          podiumImageName: 'image_table_leaderboard_icon_silver',
          rankImageName: 'leaderboard_rank_2'
        }
      case 3:
        return {
          podiumImageName: 'image_table_leaderboard_icon_bronze',
          rankImageName: 'leaderboard_rank_3'
        }
      default:
        return {
          podiumImageName: 'image_table_leaderboard_icon_golden',
          rankImageName: 'image_table_leaderboard_star'
        }
    }
  }

  const sendChangeInRankEvent = (eventName: string) => {
    trackEventCleverTap(
      eventName,
      store.AuthStore,
      {
        gameType: 'CASH',
        bigBlind: gameState?.gameBigBlind,
        listType: LEADERBOARD_TABS.cashGames.name,
        activePlayer: gameState.userSeats?.length,
        tableId: table.roomId,
        rankShift: Math.abs(lbCurrentRank - previousRank.current)
      },
      true
    )
  }

  const sendShowingNudgeEvent = (nudgeType: string) => {
    trackEventCleverTap(
      TRACK_EVENTS.LEADERBOARD_NUDGE_VIEWED,
      store.AuthStore,
      {
        gameType: 'CASH',
        bigBlind: gameState?.gameBigBlind,
        listType: LEADERBOARD_TABS.cashGames.name,
        activePlayer: gameState.userSeats?.length,
        tableId: table.roomId,
        nudgeType
      },
      true
    )
  }

  const resetData = () => {
    Logger.log(`TableLeaderboardButton::resetData`)
    previousRank.current = lbCurrentRank
    setPreviousRank(lbCurrentRank)
    setRemainingTimeLabel('')
  }

  const updateNudgeData = (data: NudeType) => {
    Logger.log(`TableLeaderboardButton::updateNudgeData`)
    tableButtonAnimationTimestamp.current = Date.now()
    setNudgeData(data)
  }

  const showTimeNudge = async () => {
    Logger.log(`TableLeaderboardButton::showTimeNudge`)
    const checkNudgeTiming = tableButtonAnimationTimestamp.current + (store.AppStaticConfigStore.leaderboardConfig?.lbButtonAnimationTime || 60000) < Date.now()
    if (checkNudgeTiming && interval.current.remainingTime) {
      sendShowingNudgeEvent(`TIME_LEFT_${interval.current.remainingTime.toUpperCase()}`)
      const subTitleColor = remainingTimeLabel === '5m' ? TEXT_COLORS.RED : remainingTimeLabel === '15m' ? TEXT_COLORS.ORANGE : TEXT_COLORS.DEFAULT
      updateNudgeData({
        title: `Ends in`,
        subTitle: `${interval.current.remainingTime.replace('m', ' mins')}`,
        subTitleColor: subTitleColor
      })
    }
  }

  const showChangeInNudge = async () => {
    Logger.log(`TableLeaderboardButton::showChangeInNudge`)
    sendShowingNudgeEvent(`MOVED_UP_${Math.abs(lbCurrentRank - previousRank.current)}_RANKS`)

    updateNudgeData({
      title: isRankIncreased ? 'Advanced' : 'Lowered',
      subTitle: `${Math.abs(lbCurrentRank - previousRank.current)} Ranks`,
      subTitleColor: isRankIncreased ? TEXT_COLORS.GREEN : TEXT_COLORS.RED
    })
  }

  const showTopRankNudge = async () => {
    Logger.log(`TableLeaderboardButton::showTopRankNudge`)
    if (!TOP_RANKS.includes(lbCurrentRank)) return

    sendShowingNudgeEvent(`STANDING_AT_${lbCurrentRank}_RANK`)
    const subTitleColor = lbCurrentRank === 2 ? TEXT_COLORS.SILVER : lbCurrentRank === 3 ? TEXT_COLORS.BRONZE : TEXT_COLORS.DEFAULT
    updateNudgeData({
      title: 'Moved to',
      subTitle: `${lbCurrentRank} Rank`,
      subTitleColor: subTitleColor
    })
  }

  const showPaidPlacesNudge = async () => {
    Logger.log(`TableLeaderboardButton::showPaidPlacesNudge`)
    sendChangeInRankEvent(TRACK_EVENTS.LEADERBOARD_ITM_SHOW)

    sendShowingNudgeEvent('IN_PAID_PLACES')

    updateNudgeData({
      title: 'Stay Ranked',
      subTitle: 'Get Paid',
      titleColor: TEXT_COLORS.WHITE,
      subTitleColor: TEXT_COLORS.WHITE
    })
  }

  const showWinnerNudge = async (lbWinner: LeaderboardUserType) => {
    Logger.log(`TableLeaderboardButton::showWinnerNudge - lbWinner: ${JSON.stringify(lbWinner)}`)
    if (!lbWinner) return

    const checkNudgeTiming = tableButtonAnimationTimestamp.current + (store.AppStaticConfigStore.leaderboardConfig?.lbButtonAnimationTime || 60000) < Date.now()

    if (checkNudgeTiming) {
      sendShowingNudgeEvent(`WINNER_NUDGE`)

      setLbWinner(lbWinner)
      updateNudgeData({
        title: `${lbWinner.username} just won`,
        subTitle: `₹${lbWinner.prize}`,
        subTitleGradient: ['rgba(255, 255, 204, 1)', 'rgba(226, 142, 0, 1)']
      })

      animateTiming(scaleEmptyButton, 0, { duration: 300 })
      animateTiming(prevRankBackgroundScale, 0, { duration: 300 })
      animateTiming(progressOpacity, 0, { duration: 100 })
      animateTiming(currRankBackgroundScale, 0, { duration: 300 })

      animateTiming(scaleEmptyButton, 1, { duration: 300, delay: 3500 })
      animateTiming(progressOpacity, 1, { duration: 200, delay: 4000 })
    } else {
      table.setLbCurrentRank(0)
    }
  }

  const animateLeaderboardButton = async () => {

    prevRankBackgroundScale.value = 1
    currRankBackgroundScale.value = 0
    scaleEmptyButton.value = 1
    progressOpacity.value = 1
    glowingButton.value = 0
    upwardArrows.value = 0
    downwardArrows.value = 0
    updatedRank.value = 0
    translatePrevRankStar.value = 0
    translatePrevRankPodium.value = 0
    translateCurrRankStar.value = 1
    translateCurrRankPodium.value = 1

    const showChangeInRankAnimation = previousRank.current && lbCurrentRank && (isRankIncreased || isRankDecreased)
    const inPlaidPlace = leaderboardData && lbCurrentRank && lbCurrentRank <= leaderboardData?.paidPlaces && (!previousRank.current || previousRank.current > leaderboardData?.paidPlaces)
    const inTopRanking = TOP_RANKS.includes(lbCurrentRank)

    Logger.log(`TableLeaderboardButton::animateLeaderboardButton - inTopRanking: ${inTopRanking}, inPlaidPlace:${inPlaidPlace} showChangeInRankAnimation: ${showChangeInRankAnimation}, lbCurrentRank:${lbCurrentRank}, previousRank: ${previousRank.current}, paidPlaces: ${leaderboardData?.paidPlaces}`)
    const checkButtonAnimationTiming = tableButtonAnimationTimestamp.current + (store.AppStaticConfigStore.leaderboardConfig?.lbButtonAnimationTime || 60000) < Date.now()

    if (checkButtonAnimationTiming) {
      if (inTopRanking) {
        showTopRankNudge()
      } else if (inPlaidPlace) {
        showPaidPlacesNudge()
      } else if (showChangeInRankAnimation) {
        showChangeInNudge()
      }
    }

    if (showChangeInRankAnimation && checkButtonAnimationTiming && !inPlaidPlace) {
      sendChangeInRankEvent(TRACK_EVENTS.LEADERBOARD_RANK_CHANGE)

      await animateTiming(prevRankBackgroundScale, 0, { duration: 300 })
      animateTiming(translatePrevRankStar, 1, { duration: 300, delay: 150 })
      animateTiming(translatePrevRankPodium, 1, { duration: 300, delay: 150 })
      await animateTiming(progressOpacity, 0, { duration: 200, delay: 100 })
      animateTiming(glowingButton, 1, { duration: 200 })
      animateTiming(glowingButton, 2, { duration: 300, delay: 100 })
      animateTiming(scaleEmptyButton, 1.3, { duration: 400, delay: 400 })

      if (isRankIncreased) {
        await animateTiming(upwardArrows, 0.4, { duration: 600 })
        await animateTiming(upwardArrows, 0.8, { duration: 600 })
        animateTiming(upwardArrows, 1, { duration: 600, delay: 600 })
        animateTiming(upwardArrows, 0, { duration: 0, delay: 600 })

      } else if (isRankDecreased) {
        await animateTiming(downwardArrows, 0.4, { duration: 700 })
        await animateTiming(downwardArrows, 0.8, { duration: 700 })
        animateTiming(downwardArrows, 1, { duration: 600, delay: 600 })
        animateTiming(downwardArrows, 0, { duration: 0, delay: 600 })

      }
      animateTiming(scaleEmptyButton, 1, { duration: 300, delay: 1000 })
      animateTiming(glowingButton, 1, { duration: 400, delay: 950 })
      await animateTiming(updatedRank, 1, { duration: 2000, delay: 200 })
      animateTiming(updatedRank, 0, { duration: 100, delay: 100 })
      await animateTiming(glowingButton, 0, { duration: 250, delay: 100 })
      animateTiming(progressOpacity, 1, { duration: 200, delay: 300 })
      animateTiming(translateCurrRankStar, 0, { duration: 300, delay: 10 })
      await animateTiming(translateCurrRankPodium, 0, { duration: 300, delay: 10 })
      await animateTiming(currRankBackgroundScale, 1, { duration: 200, delay: 150 })

    } else if (!previousRank.current && !lbCurrentRank) {
      resetData()
      await animateTiming(prevRankBackgroundScale, 0, { duration: 300 })
      await animateTiming(currRankBackgroundScale, 0, { duration: 300 })

    } else {
      resetData()
      translatePrevRankStar.value = 1
      translateCurrRankStar.value = 0
      prevRankBackgroundScale.value = 0
      currRankBackgroundScale.value = 1

      if (TOP_RANKS.includes(lbCurrentRank) || TOP_RANKS.includes(previousRank.current)) {
        translatePrevRankPodium.value = 1
        translateCurrRankPodium.value = 0
      }
    }
  }

  const syncTableLeaderboards = async () => {
    Logger.log(`TableLeaderboardButton::syncTableLeaderboards`)
    try {
      circleRef.current?.animate(0.1)
      const isSubscribed = await PubSubService.subscribePrivateChannel(userId)
      if (isSubscribed) {
        PubSubService.sendEvent(store.AuthStore.userId, PUSHER_EVENT_CONSTANTS.ALL_ACTIVE_LB_DATA)
      }
    } catch (error) {
      Logger.log(error)
    }
  }

  const updateLeaderBoardStatus = () => {
    Logger.log(`TableLeaderboardButton::updateLeaderBoardStatus`)
    clearTimeout(timeout.current)
    if (leaderboardData?.leaderboardId) {
      try {
        const remainingTime = getCountDownTime(interval.current.endTime)
        interval.current.remainingTime = remainingTime === '59m' ? '60m' : remainingTime

        if (remainingTime === '30m' || remainingTime === '20m' || remainingTime === '15m' || remainingTime === '5m') {
          setRemainingTimeLabel(interval.current.remainingTime)
          showTimeNudge()
          interval.current.shouldAnimate = false
        } else {
          setRemainingTimeLabel('')
          interval.current.shouldAnimate = true
        }

        let progress = 0
        const durationInMinutes = (interval.current.endTime - interval.current.startTime) / (1000 * 60)
        if (durationInMinutes) {
          const progressInMinutes = Math.floor((Date.now() - interval.current.startTime) / (1000 * 60))
          progress = Math.floor((progressInMinutes / durationInMinutes) * 100)
        }

        if (progress && progress > 0 && progress < 100) circleRef.current?.animate(progress)

        if (!progress || progress >= 100) syncTableLeaderboards()

      } catch (error) {
        ErrorHandler.log(`TableLeaderBoardButton::updateLeaderBoardStatus - error: ${error}`)
      }
    } else {
      syncTableLeaderboards()
    }

    const remainingTime = Math.max(interval.current.endTime - Date.now(), 0)
    const timeoutDuration = leaderboardData?.leaderboardId ? (remainingTime > 60000 ? 60000 : remainingTime + Math.round(Math.random() * 5000)) : 30000
    timeout.current = setTimeout(updateLeaderBoardStatus, timeoutDuration)
  }

  const handleOpenLeaderboard = useCallback(async () => {
    Logger.log(`TableLeaderboardButton::handleOpenLeaderboard`)
    trackEventCleverTap(
      TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED,
      store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney,
        tableId: table.roomId,
        redirectionTo: leaderboardData?.leaderboardId ? 'game_table_lb_drawer' : 'leaderboard_dashboard'
      },
      true
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (leaderboardData?.leaderboardId) {
      sharedComponents?.leaderboard?.current?.show({
        leaderboardData,
        smallBlind: gameState?.gameSmallBlind,
        bigBlind: gameState?.gameBigBlind,
        isTourney: gameState.isTourney
      })
    } else {
      navigation.navigate('Leaderboards', {
        screen: 'Cash',
        goBackRouteParams: { openTableIds: null },
        goBackRoute: 'PokerTableMain'
      })
    }
  }, [table, leaderboardData])

  const onNudgeAnimationComplete = () => {
    Logger.log(`TableLeaderboardButton::onNudgeAnimationComplete`)
    setNudgeData(null)
    resetData()
  }

  const onWinnerAnimationComplete = () => {
    Logger.log(`TableLeaderboardButton::onWinnerAnimationComplete`)
    setLbWinner(null)
    table.setLbCurrentRank(0)
  }

  useEffect(() => {
    Logger.log(`TableLeaderboardButton::useEffect - leaderboardId: ${leaderboardData?.leaderboardId}`)
    if (leaderboardData?.leaderboardId) {
      interval.current.startTime = leaderboardData.startTime
      interval.current.endTime = leaderboardData.endTime
    }

    updateLeaderBoardStatus()

    return () => clearTimeout(timeout.current)

  }, [leaderboardData?.leaderboardId])

  useEffect(() => {
    Logger.log(`TableLeaderboardButton::useEffect - winnersList: ${JSON.stringify(lbWinnerData?.winners_list)}`)

    const winnersList = lbWinnerData?.winners_list

    if (winnersList) {
      // r stands for rank in winners list, Used r to avoid large data issue on Pusher
      // p stands for prize in winners list, Used p to avoid large data issue on Pusher
      const winnerUser: any = Object.values(winnersList).find((user: any) => user.r === 1)
      if (winnerUser) {
        showWinnerNudge({
          userId: winnerUser.user_id,
          username: winnerUser.username,
          rank: winnerUser.r,
          prize: winnerUser.p,
          avatarDetails: {
            avatarImg : winnerUser.avatar_details.avatar_img,
            activeAvatar: winnerUser.avatar_details.active_avatar,
            avatarExternalImage: winnerUser.avatar_details.avatar_external_image
          }
        })
      }
    }

  }, [lbWinnerData])

  useEffect(() => {
    Logger.log(`TableLeaderboardButton::useEffect - lbCurrentRank: ${lbCurrentRank}`)
    if (lbCurrentRank !== previousRank.current) {
      animateLeaderboardButton()
    }
  }, [lbCurrentRank])


  useEffect(() => {
    Logger.log(`TableLeaderboardButton::MOUNT`)
    return () => {
      Logger.log(`TableLeaderboardButton::UNMOUNT`)
      clearTimeout(timeout.current)
    }
  }, [])

  return (
    <CustomTouchableOpacity style={[styles.TableLeaderboardButton, { right: 5 * Device.tableScale }]} onPress={handleOpenLeaderboard} activeOpacity={0.9}>

      <Reanimated.View style={[styles.LeaderboardEmptyContainer, animatedEmptyButton]}>
        <CustomImage source={images['image_table_leaderboard_empty']} style={styles.LeaderboardEmptyIcon} resizeMode={'contain'} />
      </Reanimated.View>

      {leaderboardData?.leaderboardId ? (
        <Reanimated.View style={[styles.CircleProgressContainer, animatedProgressOpacity]}>
          <CircularProgress
            ref={circleRef}
            size={Math.round(TABLE_LEADERBOARD_BUTTON_SIZE / 2)}
            width={2.5}
            maxValue={100}
            tintColor={progressRingColor}
            backgroundColor={colors.palette.black18}
            defaultDuration={0}
          />
        </Reanimated.View>
      ) : null}

      {(isRankIncreased || isRankDecreased) ? (
        <Reanimated.View style={[styles.LeaderboardGlowingContainer, animatedGlowingButton]}>
          <CustomImage
            style={styles.RankGlowImage}
            source={images[isRankIncreased ? 'image_table_leaderboard_rank_increase_button' : 'image_table_leaderboard_rank_decreased_button']}
            resizeMode={'contain'}
          />
        </Reanimated.View>
      ) : null}

      <Reanimated.View style={[styles.LeaderboardContainer, animatedLeaderBoardContainer]}>
        <View style={[styles.LeaderboardContainer, styles.OverflowHidden]}>
          <Reanimated.View style={[styles.LeaderboardIcon, animatedPrevRankLeaderboardIcon]}>
            <CustomImage source={images[getCurrentRankImage(previousRank.current).podiumImageName]} style={styles.RankPodium} />
          </Reanimated.View>
          <Reanimated.View style={[styles.LeaderboardIcon, animatedCurrRankLeaderboardIcon]}>
            <CustomImage source={images[getCurrentRankImage(lbCurrentRank).podiumImageName]} style={styles.RankPodium} />
          </Reanimated.View>

          <Reanimated.Text style={[styles.UpdatedRank, animatedRanking]}>{lbCurrentRank}</Reanimated.Text>

          {(isRankIncreased || isRankDecreased) ? (
            <Reanimated.View style={[isRankIncreased ? styles.UpwardArrows : styles.DownwardArrows, isRankIncreased ? animatedUpwardArrows : animatedDownwardArrows]}>
              <CustomImage
                style={styles.UpDownArrows}
                source={images[isRankIncreased ? 'image_table_leaderboard_rank_increased' : 'image_table_leaderboard_rank_decreased']}
                resizeMode={'contain'}
              />
            </Reanimated.View>
          ) : null}
        </View>
        <Reanimated.View style={[styles.StarContainer, animatedPrevRankStar]}>
          <CustomImage source={images[getCurrentRankImage(previousRank.current).rankImageName]} style={styles.StarImage} />
        </Reanimated.View>
        <Reanimated.View style={[styles.StarContainer, animatedCurrentRankStar]}>
          <CustomImage source={images[getCurrentRankImage(lbCurrentRank).rankImageName]} style={styles.StarImage} />
        </Reanimated.View>
      </Reanimated.View>

      {previousRankState ? (
        <Reanimated.View style={[styles.RankBackgroundContainer, animatedPrevRankBackground]}>
          <CustomImageBackground source={images['image_table_leaderboard_rank_background']} style={styles.RankBackground}>
            <CustomFastText style={styles.RankText}>{previousRankState}</CustomFastText>
          </CustomImageBackground>
        </Reanimated.View>
      ) : null}

      {lbCurrentRank ? (
        <Reanimated.View style={[styles.RankBackgroundContainer, animatedCurrRankBackground]}>
          <CustomImageBackground source={images['image_table_leaderboard_rank_background']} style={styles.RankBackground}>
            <CustomFastText style={styles.RankText}>{lbCurrentRank}</CustomFastText>
          </CustomImageBackground>
        </Reanimated.View>
      ) : null}

      {lbWinner && nudgeData ? <Avatar data={lbWinner} onAnimationComplete={onWinnerAnimationComplete}/>: null}

      {nudgeData ? <Nudge data={nudgeData} onAnimationComplete={onNudgeAnimationComplete}/> : null}

    </CustomTouchableOpacity>
  )
})
