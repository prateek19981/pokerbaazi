import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CircularProgress, CustomGradient, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase, getCountDownTime, DATE_FORMAT, getMillis, getFormattedDate } from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button-v2.styles'
import { colors } from '@theme'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated'
import { async } from 'validate.js'
import { View } from 'react-native'
import moment from 'moment'
import { TOURNEY_TYPE } from '@constants'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}

export const TableLeaderboardButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const circleRef = useRef(null)
  const [leaderboardData, setLeaderboardData] = useState({})
  const [progress, setProgress] = useState(0)
  const interval = useRef({ startTime: '', endTime: '', remainingTime: '', shouldAnimate: true })

  const { table, sharedComponents } = props
  const { gameState } = table.c

  const { tableLeaderboardData } = store.LeaderboardStore

  const previousLeaderboardId = useRef('')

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
    const first = delayedAnimation(4000, withTiming(100))
    const second = delayedAnimation(6000, withTiming(0))
    const animation = withSequence(first, second)
    width.value = withRepeat(animation, 2, true)
  }

  const getRemainingMinutes = () => {
    const remainingMilliSeconds = getMillis(interval.current.endTime, DATE_FORMAT.HH_mm_ss) - Date.now()
    return (remainingMilliSeconds / 1000) / 60
  }

  const getProgress = () => {
    const total = getMillis(interval.current.endTime, DATE_FORMAT.HH_mm_ss) - getMillis(interval.current.startTime, DATE_FORMAT.HH_mm_ss)
    const progressInMili = Date.now() - getMillis(interval.current.startTime, DATE_FORMAT.HH_mm_ss)
    const progressInPercent = (progressInMili / total) * 100
    return progressInPercent
  }

  const getCountDown = (startTime, endTime) => {
    const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
    const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
    return countDownTime
  }

  useEffect(() => {
    return () => {
      store.LeaderboardStore.updateTableLeaderboardData(table?.id)
    }
  }, [])

  const clearData = () => {
    interval.current.startTime = ''
    interval.current.endTime = ''
    interval.current.remainingTime = ''
    setLeaderboardData({})
  }

  useEffect(() => {
    const id = setTimeout(() => {
      if (leaderboardData?.leaderboardId) {
        const remainingTime = getCountDown(interval.current.startTime, interval.current.endTime)
        interval.current.remainingTime = remainingTime === '59m' ? '60m' : remainingTime
        if (remainingTime === '59m' || remainingTime === '45m' || remainingTime === '30m' || remainingTime === '15m') {
          interval.current.shouldAnimate && animate()
          interval.current.shouldAnimate = false
        } else {
          interval.current.shouldAnimate = true
        }
        let progress = getProgress()
        // console.log("Progress : ", progress, interval.current)
        if (progress > 101 && previousLeaderboardId.current !== leaderboardData?.leaderboardId) {
          previousLeaderboardId.current = leaderboardData?.leaderboardId
          progress = 0
          clearData()
          const { gameBigBlind, isAllInFold, isZoomGame } = gameState || {}
          const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
          store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameBigBlind, tournamentTypeId, true, table?.id)
        }
        setProgress(progress)
      }
    }, 1000)

    return () => clearTimeout(id)
  })

  useEffect(() => {
    if (Object.keys(tableLeaderboardData).length && table?.id && tableLeaderboardData?.[table?.id]) {
      // console.log("table ", tableLeaderboardData)
      const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex } = tableLeaderboardData[table?.id] || {}
      // const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex } = leaderboardData || {}
      const leaderBoardFinished = false
      const gameType = gameState?.isTourney ? 'tournament' : 'cash'
      const leaderboardTypeDetails = store.LeaderboardStore.getLeaderboardTypeDetails(
        gameType,
        selectedPromotionIndex,
        groupId,
        leaderBoardFinished,
      )
      // const startTime = leaderboardTypeDetails?.intervals?.[0].startTime
      // const endTime = leaderboardTypeDetails?.intervals?.[0].endTime
      const startTime = leaderboardTypeDetails?.startTime
      const endTime = leaderboardTypeDetails?.endTime
      interval.current.startTime = startTime
      interval.current.endTime = endTime
      setLeaderboardData(tableLeaderboardData[table?.id])
      // setProgress(getProgress())
    }
  }, [tableLeaderboardData])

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
    // const leaderboardData = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameState?.gameBigBlind)

    //  If leaderboard api fails, do not navigate when user clicks leaderboard button
    // if (!leaderboardData.success) {
    //   return
    // }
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

  if (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial || table.isPracticeTable) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard}>
        <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} />
        {leaderboardData?.leaderboardId ? (
          <CircularProgress
            ref={circleRef}
            size={26}
            width={3}
            fill={progress}
            maxValue={100}
            style={styles.CircleProgress}
            tintColor={colors.palette.yellow42}
            backgroundColor={colors.palette.black18}
          />
        ) : null}
       {leaderboardData?.leaderboardId ? <Animated.View style={styling}>
          <CustomGradient
            style={styles.timeInnerContainer}
            colors={['#1488CC', '#2B32B2']}
            useAngle={true}
            angle={90}
          >
            <CustomText style={styles.timetext} numberOfLines={1}>
              ENDS IN: {interval.current.remainingTime.toUpperCase()}
            </CustomText>
          </CustomGradient>
        </Animated.View> : null
        }
      </CustomTouchableOpacity>
    )
  }
})
