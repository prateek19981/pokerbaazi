import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

import { useStores } from '@models'
import { CircularProgress, CustomGradient, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { AppHaptics, DATE_FORMAT, Device, getCountDownTime, getFormattedDate, getMillis, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { colors } from '@theme'
import { TOURNEY_TYPE } from '@constants'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button-v2.styles'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}

export const TableLeaderboardButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const circleRef = useRef(null)
  const [leaderboardData, setLeaderboardData] = useState<any>({})
  const [remainingTimeLabel, setRemainingTimeLabel] = useState('')
  const interval = useRef({ startTime: '', endTime: '', remainingTime: '', shouldAnimate: true })
  const timeout = useRef(null)

  const { table, sharedComponents } = props
  const { gameState } = table.c

  const { cashLeaderboardData, tableLeaderboardData, filterDetails } = store.LeaderboardStore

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
      store.LeaderboardStore.updateTableLeaderboardData(table?.id)
    }
  }, [])

  const clearData = () => {
    interval.current.startTime = ''
    interval.current.endTime = ''
    interval.current.remainingTime = ''
    setLeaderboardData({})
  }
  const updateLeaderBoardStatus = () => {
    if (leaderboardData?.leaderboardId) {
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
      let progress = getProgress()
      if (progress > 101 && previousLeaderboardId.current !== leaderboardData?.leaderboardId) {
        previousLeaderboardId.current = leaderboardData?.leaderboardId
        progress = 0
        clearData()
        const { gameBigBlind, isAllInFold, isZoomGame } = gameState || {}
        const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
        store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameBigBlind, tournamentTypeId, true, table?.id)
      }
      if (progress && progress > 0 && progress <= 100) {
        circleRef.current?.animate(progress)
      }
    }
    setTimeout(updateLeaderBoardStatus, 60000)
  }

  useEffect(() => {

    updateLeaderBoardStatus()

    return () => clearTimeout(timeout.current)

  }, [leaderboardData])

  useEffect(() => {
    if (Object.keys(tableLeaderboardData).length && table?.id && tableLeaderboardData?.[table?.id]) {
      const { promotionType, groupId, selectedPromotionIndex } = tableLeaderboardData[table?.id] || {}
      const leaderBoardFinished = false
      const gameType = gameState?.isTourney ? 'tournament' : 'cash'
      const leaderboardTypeDetails = store.LeaderboardStore.getLeaderboardTypeDetails(
        gameType,
        selectedPromotionIndex,
        groupId,
        leaderBoardFinished,
      )
      cashLeaderboardData.forEach((element) => {
        if (promotionType === element.promotionType) {
          filterDetails.updateSelectedPromotion(selectedPromotionIndex, promotionType)
        }
      })
      const startTime = leaderboardTypeDetails?.startTime
      const endTime = leaderboardTypeDetails?.endTime
      interval.current.startTime = startTime
      interval.current.endTime = endTime
      setLeaderboardData(tableLeaderboardData[table?.id])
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
          />
        ) : null}
        {(leaderboardData?.leaderboardId && remainingTimeLabel) ? (
          <Animated.View style={styling}>
            <CustomGradient style={styles.timeInnerContainer} colors={['#1488CC', '#2B32B2']} useAngle={true} angle={90}>
              <CustomText style={styles.timetext} numberOfLines={1}>
                ENDS IN: {remainingTimeLabel.toUpperCase()}
              </CustomText>
            </CustomGradient>
          </Animated.View>
        ) : null}
      </CustomTouchableOpacity>
    )
  }
})
