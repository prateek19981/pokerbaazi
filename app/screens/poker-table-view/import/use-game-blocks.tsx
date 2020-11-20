import React, { useCallback, useRef, useState, useEffect, useMemo } from 'react'
import { Animated } from 'react-native'
import { useStores } from '@models'
import {
  BlockChatBubble,
  BlockDealCards,
  BlockDealer,
  BlockEmoji,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
} from '../blocks'
import { useAnimatedValue } from '@utils'
import { DURATION_BLOCKS } from '../poker-table-view.config'

export const FADE_DURATION = 200 // Should be same as blocker show/hide duration

export const useGameBlocks = (table, points) => {

  const store = useStores()
  const visible = useAnimatedValue(0)

  const blocks = {
    dealCards: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerImage: useRef(null),
    playerBadge: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null)
  }

  const onPlayerImagePress = useCallback(seatIdPressed => {

    const seatInfo = table.userSeats.find((user: any) => user.seatId === seatIdPressed)
    if (!seatInfo) {
      if (!table.userSeated) {
        if (table.lobbyId === 1) {
          store.PokerTables.setShowBuyIn({ isVisible: true, seatId: seatIdPressed })
        }
      }
    } else {
      store.PokerTables.setShowOpponentModal({ isVisible: true, seatId: seatIdPressed })
    }
  }, [table.allSeatsInfo])

  const showBlocks = () => {
    return new Promise((resolve, reject) => {
      Animated.timing(visible, {
        toValue: 1,
        duration: FADE_DURATION,
        useNativeDriver: true,
      }).start(resolve)
    })
  }

  const hideBlocks = () => {
    return new Promise((resolve, reject) => {
      Animated.timing(visible, {
        toValue: 0,
        duration: FADE_DURATION,
        useNativeDriver: true,
      }).start(resolve)
    })
  }

  const cachedBlocks = useMemo(() => {
    return table.pointsReady && (
      <Animated.View style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        opacity: visible,
      }}>
        <BlockMoveChips ref={blocks.moveChips} points={points} duration={DURATION_BLOCKS}/>
        <BlockOpenCards ref={blocks.openCards} duration={DURATION_BLOCKS}/>
        <BlockWinner ref={blocks.winner} points={points} duration={DURATION_BLOCKS}/>
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress} duration={DURATION_BLOCKS}/>
        <BlockTiming ref={blocks.timing} points={points} duration={DURATION_BLOCKS}/>
        <BlockPlayerBadge ref={blocks.playerBadge} points={points} onPress={onPlayerImagePress} duration={DURATION_BLOCKS}/>
        <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS}/>
        <BlockDealer ref={blocks.dealer} points={points} duration={DURATION_BLOCKS}/>
        <BlockChatBubble ref={blocks.chatBubble} points={points} />
        <BlockEmoji ref={blocks.emoji} points={points} />
      </Animated.View>
    )
  }, [table.pointsReady])

  return {
    ...blocks,
    showBlocks,
    hideBlocks,
    renderBlocks: () => cachedBlocks
  }

}
