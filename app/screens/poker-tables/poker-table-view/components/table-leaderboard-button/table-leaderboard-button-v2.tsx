import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { CircularProgress, CustomGradient, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import {
  AppHaptics,
  DATE_FORMAT,
  Device,
  getCountDownTime,
  getFormattedDate,
  getFormattedDateInUTC,
  getMillis,
  images,
  TRACK_EVENTS,
  trackCustomEventFirebase,
} from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { styles } from './table-leaderboard-button-v2.styles'
import { colors } from '@theme'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated'
import { TOURNEY_TYPE } from '@constants'
import { ACTIVE_SERVICE, PubSubServiceAdapter, PUSHER_EVENT_CONSTANTS } from '@services'
import { Logger } from '@baazi-games/rn-services-logger'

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

export const TableLeaderboardButton = observer(forwardRef((props:TableTopUpProps, ref) => {
  const store = useStores()
  const userId = store.AuthStore.userId
  const navigation = useNavigation()
  const circleRef = useRef(null)
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardDataType>({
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
  })
  const [remainingTimeLabel, setRemainingTimeLabel] = useState('')
  const interval = useRef({ startTime: '', endTime: '', remainingTime: '', shouldAnimate: true })
  const timeout = useRef(null)
  const timeout = useRef(null)

  const { table, sharedComponents } = props
  const { gameState } = table.c

  const { tableLeaderboardData, tableLeaderboardStatsEventCache } = store.LeaderboardStore

  const retryFlag = useRef(0)
  // storing tableId because accessing table.id on unmount causing "table.id is not a part of mobx tree"
  const tableId = useRef(table?.id).current

  const width = useSharedValue(0)
  const styling = useAnimatedStyle(() => {
    return {
      ...styles.timeContainer,
      width: width.value,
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
    }
  }, [])

  const clearData = () => {
    interval.current.startTime = ''
    interval.current.endTime = ''
    interval.current.remainingTime = ''
    setLeaderboardData({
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
    })
  }
  const syncTableLeaderboards = () => {
    const service = PubSubServiceAdapter.getInstance(ACTIVE_SERVICE)
    table.c?.fireAnimationEvent('table-details-show-leaderboard-data', { userRank: 0, paidPlaces: 0, promotionName: '' })
    const isSubscribed = service.subscribeChannel(userId)
    if (isSubscribed) {
      service.sendEvent(store.AuthStore.userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_ALL_ACTIVE_LB)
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
        if (progress > 100) {
          retryFlag.current += 1
          if (retryFlag.current === 3) {
            retryFlag.current = 0
            clearData()
          }
          syncTableLeaderboards()
        }
        if (progress && progress > 0 && progress <= 100) {
          circleRef.current?.animate(progress)
        }
      } catch (error) {
        console.log(error)
      }
    }

    timeout.current = setTimeout(updateLeaderBoardStatus, 60000)

  }

  useEffect(() => {

    updateLeaderBoardStatus()

    return () => clearTimeout(timeout.current)

  }, [leaderboardData])

  useEffect(() => {
    if (Object.keys(tableLeaderboardData).length && table?.id && tableLeaderboardData?.[table?.id]) {
      const { startDate, endDate } = tableLeaderboardData[table?.id] || {}
      const startTime = getFormattedDateInUTC(new Date(startDate * 1000), DATE_FORMAT.HH_mm_ss, false)
      const endTime = getFormattedDateInUTC(new Date(endDate * 1000), DATE_FORMAT.HH_mm_ss, false)
      interval.current.startTime = startTime
      interval.current.endTime = endTime
      setLeaderboardData(tableLeaderboardData[table?.id])
    }
  }, [tableLeaderboardData])

  useEffect(() => {
    if (tableLeaderboardStatsEventCache?.length) {
      const { isAllInFold, isZoomGame, gameBigBlind } = gameState
      const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
      store.LeaderboardStore.fetchTableLeaderBoardData(table.gameId, gameBigBlind, tournamentTypeId, table.id)
    }
  }, [tableLeaderboardStatsEventCache])

  const handleOpenLeaderboard = useCallback(async () => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney,
    })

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

  useImperativeHandle(ref, () => ({ syncTableLeaderboards }))

  if (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial || table.isPracticeTable) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard} activeOpacity={0.9}>
        <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} height={26} width={26} />
        {leaderboardData?.leaderboardId ? (
          <CircularProgress
            ref={circleRef}
            size={24}
            width={3}
            maxValue={100}
            style={styles.CircleProgress}
            tintColor={colors.palette.yellowPC}
            backgroundColor={colors.palette.black18}
            defaultDuration={0}
            defaultDuration={0}
          />
        ) : null}
        {leaderboardData?.leaderboardId && remainingTimeLabel ? (
          <Animated.View style={styling}>
            <CustomGradient style={styles.timeInnerContainer} colors={['#1488CC', '#2B32B2']} useAngle={true} angle={90}>
              <CustomText style={styles.TimeText} numberOfLines={1}>
                ENDS IN: {remainingTimeLabel}
              </CustomText>
            </CustomGradient>
          </Animated.View>
        ) : null}
      </CustomTouchableOpacity>
    )
  }
}))
