import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated'

import { useStores } from '@models'
import { CircularProgress, CustomLinearGradient, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { AppHaptics, DATE_FORMAT, Device, getCountDownTime, getFormattedDate, getFormattedDateInUTC, getMillis, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { TOURNEY_TYPE } from '@constants'
import { ACTIVE_SERVICE, Logger, PubSubServiceAdapter, PUSHER_EVENT_CONSTANTS } from '@services'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { styles } from './table-leaderboard-button.styles'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}

interface LeaderboardDataType {
  leaderboardId: string
  groupId: number
  userRank: number
  paidPlaces: number
  createdAt: number
  endDate: number
  startDate: number
  promotionName: string
  success: boolean
  points: number
  timestamp: number
  userId: number
}

const NO_LEADERBOARD: LeaderboardDataType = {
  createdAt: 0,
  endDate: 0,
  groupId: 0,
  leaderboardId: '',
  paidPlaces: 0,
  points: 0,
  promotionName: '',
  startDate: 0,
  success: false,
  timestamp: 0,
  userId: 0,
  userRank: 0
}

export const TableLeaderboardButton = observer((props:TableTopUpProps) => {
  const store = useStores()
  const userId = store.AuthStore.userId
  const navigation = useNavigation()
  const circleRef = useRef(null)

  const [remainingTimeLabel, setRemainingTimeLabel] = useState('')
  const [leaderboardId, setLeaderboardId] = useState('')
  const interval = useRef({ startTime: '', endTime: '', remainingTime: '', shouldAnimate: true })
  const timeout = useRef(null)
  const allActiveLeaderboardTimeout = useRef(null)

  const { table, sharedComponents } = props
  const { gameState } = table.c

  const { tableLeaderboardData, tableLeaderboardStatsEventCache } = store.LeaderboardStore

  const tableId = useRef(table?.id).current
  const leaderboardData = useMemo(() => {
    const tableLeaderboard = tableLeaderboardData?.[tableId]
    if (tableLeaderboard) {
      const { startDate, endDate } = tableLeaderboard
      const startTime = getFormattedDateInUTC(new Date(startDate * 1000), DATE_FORMAT.HH_mm_ss, false)
      const endTime = getFormattedDateInUTC(new Date(endDate * 1000), DATE_FORMAT.HH_mm_ss, false)
      interval.current.startTime = startTime
      interval.current.endTime = endTime
    }
    return tableLeaderboard || NO_LEADERBOARD
  }, [tableLeaderboardData?.[tableId]?.leaderboardId])

  const width = useSharedValue(0)
  const opacity = useDerivedValue(() => {
    return width.value > 0 ? 1 : 0
  }, [width.value])

  const animatedStyling = useAnimatedStyle(() => {
    return {
      ...styles.timeContainer,
      width: width.value,
      opacity: opacity.value,
    }
  })

  const delayedAnimation = (delay, animation) => {
    'worklet'
    return withDelay(delay, animation)
  }

  const animate = () => {
    'worklet'
    const first = delayedAnimation(4000, withTiming(96))
    const second = delayedAnimation(6000, withTiming(0))
    const animation = withSequence(first, second)
    width.value = withRepeat(animation, 2, true)
  }

  const getProgress = () => {
    const total = getMillis(interval.current.endTime, DATE_FORMAT.HH_mm_ss) - getMillis(interval.current.startTime, DATE_FORMAT.HH_mm_ss)
    if (total) {
      const progressInMilli = Date.now() - getMillis(interval.current.startTime, DATE_FORMAT.HH_mm_ss)
      return (progressInMilli / total) * 100
    }
    return 0
  }

  const getCountDown = (startTime, endTime) => {
    const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
    return getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
  }

  useEffect(() => {
    return () => {
      store.LeaderboardStore.updateTableLeaderboardData(tableId)
      clearTimeout(allActiveLeaderboardTimeout.current)
    }
  }, [])

  const syncTableLeaderboards = () => {
    try {
      store.LeaderboardStore.updateTableLeaderboardData(tableId)
      circleRef.current?.animate(0.1)
      const service = PubSubServiceAdapter.getInstance(ACTIVE_SERVICE)
      const isSubscribed = service.subscribeChannel(userId)
      if (isSubscribed) {
        clearTimeout(allActiveLeaderboardTimeout.current)
        allActiveLeaderboardTimeout.current = setTimeout(() => {
          service.sendEvent(store.AuthStore.userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_ALL_ACTIVE_LB)
        }, 5000)
      }
    } catch (error) {
      Logger.log(error)
    }
  }

  const updateLeaderBoardStatus = () => {
    clearTimeout(timeout.current)
    if (leaderboardData?.leaderboardId) {
      try {
        const remainingTime = getCountDown(interval.current.startTime, interval.current.endTime)
        interval.current.remainingTime = remainingTime === '59m' ? '60m' : remainingTime
        if (remainingTime === '59m' || remainingTime === '45m' || remainingTime === '30m' || remainingTime === '15m') {
          setRemainingTimeLabel(interval.current.remainingTime)
          interval.current.shouldAnimate && animate()
          interval.current.shouldAnimate = false
        } else {
          setRemainingTimeLabel('')
          interval.current.shouldAnimate = true
        }
        const progress = getProgress()
        if (progress && progress > 0 && progress <= 100) {
          circleRef.current?.animate(progress)
        } else {
          syncTableLeaderboards()
        }
      } catch (error) {
        console.log(error)
      }
    }

    timeout.current = setTimeout(updateLeaderBoardStatus, 60000)
  }

  // useEffect(() => {

  //   updateLeaderBoardStatus()

  //   return () => clearTimeout(timeout.current)

  // }, [leaderboardData?.leaderboardId])

  useEffect(() => {
    table.c?.fireAnimationEvent('table-details-show-leaderboard-data', { userRank: 0, paidPlaces: 0, promotionName: '' })
    if (leaderboardData?.leaderboardId) {
      setLeaderboardId(leaderboardData?.leaderboardId)
    }
  }, [leaderboardData?.leaderboardId])

  useEffect(() => {
    updateLeaderBoardStatus()

    return () => clearTimeout(timeout.current)
  }, [leaderboardId])

  useEffect(() => {
    if (tableLeaderboardStatsEventCache?.length) {
      const { isAllInFold, isZoomGame, gameBigBlind } = gameState
      const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
      store.LeaderboardStore.fetchTableLeaderBoardData(table.gameId, gameBigBlind, tournamentTypeId, table.id)
    }
  }, [tableLeaderboardStatsEventCache])

  const handleOpenLeaderboard = useCallback(async () => {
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
        redirectionTo: leaderboardData?.leaderboardId ? 'game_table_lb_drawer' : 'leaderboard_dashboard',
      },
      true,
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (leaderboardData?.leaderboardId) {
      sharedComponents?.leaderboard?.current?.show(leaderboardData, gameState)
    } else {
      navigation.navigate('Leaderboards', {
        screen: 'Cash',
        goBackRouteParams: { openTableIds: null },
        goBackRoute: 'PokerTableMain',
      })
    }
  }, [table, leaderboardData])

  return useMemo(() => {
    if (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial || table.isPracticeTable) {
      return null
    } else {
      return (
        <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard} activeOpacity={0.9}>
          {leaderboardData?.leaderboardId ? (
            <CircularProgress
              ref={circleRef}
              size={20}
              width={3}
              maxValue={100}
              style={styles.CircleProgress}
              tintColor={colors.palette.yellowPC}
              backgroundColor={colors.palette.black18}
              defaultDuration={0}
            />
          ) : null}
          <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} height={22} width={22} />
          {leaderboardData?.leaderboardId && remainingTimeLabel ? (
            <Animated.View style={[styles.timeContainer, animatedStyling]}>
              <CustomLinearGradient style={styles.timeInnerContainer} colors={['#1488CC', '#2B32B2']} useAngle={true} angle={90}>
                <CustomText style={styles.TimeText} numberOfLines={1}>
                  ENDS IN: {remainingTimeLabel}
                </CustomText>
              </CustomLinearGradient>
            </Animated.View>
          ) : null}
        </CustomTouchableOpacity>
      )
    }
  }, [remainingTimeLabel, leaderboardData?.leaderboardId])
})
