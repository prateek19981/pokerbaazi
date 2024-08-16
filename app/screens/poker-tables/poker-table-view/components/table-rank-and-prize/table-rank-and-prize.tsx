import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { animateTiming, convertNumberToCommasKLC, images, trackEventCleverTap, TRACK_EVENTS, getGameListType } from '@utils'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomText } from '@components'
import { PokerTableType, useStores } from '@models'

import { DIVIDER_GRADIENT, MESSAGE_BACKGROUND_WIDTH, styles, TEXT_BACKGROUND } from './table-rank-and-prize.styles'

interface TableRankAndPrizeProps {
  table: PokerTableType
}

export interface TableRankAndPrizeRef {
  showLeaderboardData: (data: ObjectType) => void
  resetLeaderboardData: () => void
}

const START_DELAY = 1300
const RANK_SHOW_HIDE_DURATION = 300
const MESSAGE_SHOW_HIDE_DURATION = 300
const MESSAGE_DISPLAY_DURATION = 2600

const TIMELINE = {
  INIT: 0,
  START: START_DELAY,
  HIDE_RANK_PRIZE: START_DELAY + RANK_SHOW_HIDE_DURATION,
  SHOW_MESSAGE: START_DELAY + RANK_SHOW_HIDE_DURATION + MESSAGE_SHOW_HIDE_DURATION,
  HIDE_MESSAGE_START: START_DELAY + RANK_SHOW_HIDE_DURATION + MESSAGE_SHOW_HIDE_DURATION + MESSAGE_DISPLAY_DURATION,
  HIDE_MESSAGE: START_DELAY + RANK_SHOW_HIDE_DURATION + MESSAGE_SHOW_HIDE_DURATION + MESSAGE_DISPLAY_DURATION + MESSAGE_SHOW_HIDE_DURATION,
  SHOW_RANK_PRIZE: START_DELAY + RANK_SHOW_HIDE_DURATION + MESSAGE_SHOW_HIDE_DURATION + MESSAGE_DISPLAY_DURATION + MESSAGE_SHOW_HIDE_DURATION + RANK_SHOW_HIDE_DURATION,
}

export const TableRankAndPrize = forwardRef((props: TableRankAndPrizeProps, ref: Ref<TableRankAndPrizeRef>) => {
  const store = useStores()

  const { table } = props

  const animating = useRef(false)
  const tableMessageTimestamp = useRef(0)
  const nudgeType = useRef('')

  const animatedValue = useSharedValue(0, true)

  const [leaderboardData, setLeaderboardData] = useState<ObjectType | null>(null)
  const [textMessage, setTextMessage] = useState<string>('')

  const animatedPrizeText = useAnimatedStyle(() => {
    const inputRange = [TIMELINE.INIT, TIMELINE.START, TIMELINE.HIDE_RANK_PRIZE, TIMELINE.HIDE_MESSAGE, TIMELINE.SHOW_RANK_PRIZE]
    return {
      ...styles.RankAndTotalPrizeContainer,
      transform: [{ translateX: interpolate(animatedValue.value, inputRange, [0, 0, 100, 100, 0]) }],
      opacity: interpolate(animatedValue.value, inputRange, [1, 1, 0, 0, 1])
    }
  })

  const animatedRankText = useAnimatedStyle(() => {
    const inputRange = [TIMELINE.INIT, TIMELINE.START, TIMELINE.HIDE_RANK_PRIZE, TIMELINE.HIDE_MESSAGE, TIMELINE.SHOW_RANK_PRIZE]

    return {
      ...styles.RankAndTotalPrizeContainer,
      transform: [{ translateX: interpolate(animatedValue.value, inputRange, [0, 0, -100, -100, 0]) }],
      opacity: interpolate(animatedValue.value, inputRange, [1, 1, 0, 0, 1])
    }
  })

  const animatedDivider = useAnimatedStyle(() => {
    return {
      opacity: interpolate(
        animatedValue.value,
        [0, TIMELINE.START, TIMELINE.HIDE_RANK_PRIZE, TIMELINE.HIDE_MESSAGE, TIMELINE.SHOW_RANK_PRIZE],
        [1, 1, 0, 0, 1]
      )
    }
  })

  const animatedMessage = useAnimatedStyle(() => {
    const inputRange = [
      TIMELINE.INIT,
      TIMELINE.HIDE_RANK_PRIZE,
      TIMELINE.SHOW_MESSAGE,
      TIMELINE.HIDE_MESSAGE,
      TIMELINE.SHOW_RANK_PRIZE
    ]
    return {
      ...styles.MessageContainer,
      transform: [
        { translateX: interpolate(animatedValue.value, inputRange, [0, 0, -MESSAGE_BACKGROUND_WIDTH, -MESSAGE_BACKGROUND_WIDTH, 0]) }
      ],
      opacity: interpolate(animatedValue.value, inputRange, [0, 0, 1, 1, 0])
    }
  })

  const sendShowingTableNudgeEvent = () => {
    if (nudgeType.current) {

      const { gameState } = table.c || {}
      trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_TABLE_NUDGE_VIEWED, store.AuthStore, {
        gameType: 'CASH',
        bigBlind: gameState?.gameBigBlind,
        listType: getGameListType(gameState),
        activePlayer: gameState.userSeats?.length,
        tableId: table.roomId,
        nudgeType: nudgeType.current
      })
      nudgeType.current = ''
    }
  }

  const animateTextAndMessage = async () => {
    if (animating.current) return

    sendShowingTableNudgeEvent()

    tableMessageTimestamp.current = Date.now()
    animating.current = true
    animatedValue.value = 0

    await animateTiming(animatedValue, TIMELINE.SHOW_RANK_PRIZE, { duration: TIMELINE.SHOW_RANK_PRIZE })
    setTextMessage('')
    animating.current = false
  }

  const showLeaderboardData = useRef((data: ObjectType) => {
    if (data) {
      setLeaderboardData({
        rank: Number(data.rank || 0),
        prize: data.prize,
        paidPlaces: Number(data.paid_places),
        rankJump: data.rank_jump,
        payJump: data.pay_jump,
        rankJumpCoins: data.rank_jump_coins
      })
    } else {
      setLeaderboardData(null)
    }
  }).current

  const resetLeaderboardData = () => {
    animatedValue.value = 0
    animating.current = false
    setLeaderboardData(null)
  }

  useEffect(() => {
    if (textMessage) {
      animateTextAndMessage()
    } else {
      animatedValue.value = 0
    }
  }, [textMessage])


  useEffect(() => {
    if (leaderboardData && table.tableLbConfig.tableMessageEnabled) {
      if (tableMessageTimestamp.current + table.tableLbConfig.tableMessageInterval < Date.now()) {
        const { rankJump, payJump, rank, paidPlaces, rankJumpCoins } = leaderboardData
        const tableRankMessages = store.AppStaticConfigStore.leaderboardConfig?.tableRankMessages
        if (rank && tableRankMessages) {
          const ranksAway = rank - paidPlaces
          if (ranksAway > 0 && ranksAway <= 5 && tableRankMessages.winningsAway) {
            nudgeType.current = `JUMP_RANKS_TO_GET_PAID`
            setTextMessage(
              tableRankMessages.winningsAway
                .replace('__RANKS_AWAY__', ranksAway)
                .replace('ranks', Number(ranksAway) === 1 ? 'rank' : 'ranks')
            )
          } else if (payJump && tableRankMessages.payJump) {
            nudgeType.current = `JUMP_RANKS_TO_EARN_MORE`
            setTextMessage(
              tableRankMessages.payJump
                .replace('__PAY_JUMP__', payJump)
                .replace('ranks', Number(payJump) === 1 ? 'rank' : 'ranks')
            )
          } else if (rankJump && rankJumpCoins && tableRankMessages.rankJumpCoins) {
            nudgeType.current = `EARN_COINS_TO_JUMP_RANKS`
            const coins = table.tableLbConfig.ceilCoins ? Math.ceil(rankJumpCoins) : +Number(rankJumpCoins).toFixed(2)
            setTextMessage(
              tableRankMessages.rankJumpCoins
                .replace('__RANK_JUMP_COINS__', coins)
                .replace('__RANK_JUMP_', rankJump)
                .replace('ranks', Number(rankJump) === 1 ? 'rank' : 'ranks')
                .replace('coins', Number(coins) === 1 ? 'coin' : 'coins')
            )
          }
        }
      }
    }
  }, [leaderboardData])


  useImperativeHandle(ref, () => ({ showLeaderboardData, resetLeaderboardData }))

  if (!leaderboardData || (!leaderboardData.prize && !leaderboardData.rank)) {
    return null
  }


  return (
    <View style={styles.Center}>
      <CustomLinearGradient colors={DIVIDER_GRADIENT} style={styles.HorizontalDivider} start={{ x: 1, y: 1 }} end={{ x: 0, y: 1 }} />
      <View style={styles.RankAndTotalPrizeContainer}>
        {leaderboardData.prize ? (
          <View style={styles.RankAndTotalPrizeInnerContainer}>
            <Animated.View style={animatedPrizeText}>
              <CustomImage style={styles.Icon} source={images['leaderboard_prize']} contentFit={'contain'} />
              <CustomFastText style={styles.RankAndTotalPrizeText}>{`Prize ₹${convertNumberToCommasKLC(leaderboardData.prize)}`}</CustomFastText>
            </Animated.View>
          </View>
        ) : null}
        {leaderboardData.prize && leaderboardData.rank ? (
          <Animated.View style={animatedDivider}>
            <CustomLinearGradient colors={DIVIDER_GRADIENT} style={styles.VerticalDivider}></CustomLinearGradient>
          </Animated.View>
        ) : null}
        {leaderboardData.rank ? (
          <View style={styles.RankAndTotalPrizeInnerContainer}>
            <Animated.View style={animatedRankText}>
              <CustomImage style={styles.Icon} source={images['leaderboard_rank']} contentFit={'contain'} />
              <CustomFastText style={styles.RankAndTotalPrizeText}>{'Rank ' + leaderboardData.rank}</CustomFastText>
            </Animated.View>
          </View>
        ) : null}
      </View>

      {textMessage ? (
        <View style={styles.HiddenContainer}>
          <Animated.View style={animatedMessage}>
            <CustomLinearGradient colors={TEXT_BACKGROUND} style={styles.MessageBackground} start={{ x: 1, y: 1 }} end={{ x: 0, y: 1 }}>
              <CustomText style={styles.MessageText} numberOfLines={1}>{textMessage}</CustomText>
            </CustomLinearGradient>
          </Animated.View>
        </View>
      ) : null}

      <CustomLinearGradient colors={DIVIDER_GRADIENT} style={styles.HorizontalDivider} start={{ x: 1, y: 1 }} end={{ x: 0, y: 1 }} />
    </View>
  )
})
