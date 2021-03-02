import React, { useCallback, useRef, useMemo } from 'react'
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
  BlockHandStrength,
  BlockWinningHand
} from '../blocks'
import { config } from '@config'
import { DURATION_BLOCKS } from '../poker-table-view.config'
import { PokerTableView } from '../../../models/poker-tables/poker-table-view'
import { PlayerPoints } from './use-game-points'

export const FADE_DURATION = 200 // Should be same as blocker show/hide duration

export const useGameBlocks = (table: PokerTableView, gameState, points: PlayerPoints) => {

  const store = useStores()
  const opacity = useRef(new Animated.Value(0)).current
  const blocksRef = useRef(null)
  const blockerVisible = useRef(false)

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
    emoji: useRef(null),
    handStrength: useRef(null),
    winningHand: useRef(null),
  }

  const onPlayerImagePress = useCallback(seatIdPressed => {

    const seatInfo = gameState.state.userSeats.find((user: any) => user.seatId === seatIdPressed)
    if (!seatInfo) {
      if (!gameState.state.userSeated && !gameState.state.isTourney) {
        store.PokerTables.setShowBuyIn({ isVisible: true, seatId: seatIdPressed })
      }
    } else {
      store.PokerTables.setShowOpponentModal({ isVisible: true, seatId: seatIdPressed })
    }
  }, [table])

  const onCardPress = useCallback(async (seatId: number, cardIndexPressed: number, showCardSelected: boolean) => {
    if (gameState.state.userSeated && gameState.state.userSeatId === seatId) {
      await table.c.setShowCards(cardIndexPressed, showCardSelected)
    }

  }, [table, gameState?.state])

  const onBlocksLayout = useCallback(() => {
    blocksRef.current.measure(() => table.setBlocksReady(true))
  }, [table])

  const showBlocks = (duration = FADE_DURATION) => {
    return new Promise((resolve, reject) => {
      if (!blockerVisible.current) {
        blockerVisible.current = true
        Animated.timing(opacity, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }).start(resolve)
      } else {
        resolve()
      }
    })
  }

  const hideBlocks = (duration = FADE_DURATION) => {
    return new Promise((resolve, reject) => {
      table.setBlocksVisible(false)
      if (blockerVisible.current) {
        blockerVisible.current = false
        Animated.timing(opacity, {
          toValue: 0,
          duration: duration,
          useNativeDriver: true,
        }).start(resolve)
      } else {
        resolve()
      }
    })
  }

  const cachedBlocks = useMemo(() => {
    return table.pointsReady && (
      <Animated.View
        ref={blocksRef}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity: opacity,
        }}
        onLayout={onBlocksLayout}
      >
        {config.ENABLED_BLOCKS.moveChips && <BlockMoveChips ref={blocks.moveChips} points={points} duration={DURATION_BLOCKS} />}
        {config.ENABLED_BLOCKS.openCards && <BlockOpenCards ref={blocks.openCards} duration={DURATION_BLOCKS}/>}
        {config.ENABLED_BLOCKS.winner && <BlockWinner ref={blocks.winner} points={points} duration={DURATION_BLOCKS}/>}
        {config.ENABLED_BLOCKS.playerImage && <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress} duration={DURATION_BLOCKS}/>}
        {config.ENABLED_BLOCKS.timing && <BlockTiming ref={blocks.timing} points={points} duration={DURATION_BLOCKS}/>}
        {config.ENABLED_BLOCKS.playerBadge && <BlockPlayerBadge ref={blocks.playerBadge} points={points} onPress={onPlayerImagePress} duration={DURATION_BLOCKS} />}
        {config.ENABLED_BLOCKS.dealCards && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} onCardPress={onCardPress}/>}
        {config.ENABLED_BLOCKS.dealer && <BlockDealer ref={blocks.dealer} points={points} duration={DURATION_BLOCKS}/>}
        {config.ENABLED_BLOCKS.chatBubble && <BlockChatBubble ref={blocks.chatBubble} points={points} />}
        {config.ENABLED_BLOCKS.emoji && <BlockEmoji ref={blocks.emoji} points={points} onPress={onPlayerImagePress} />}
        {config.ENABLED_BLOCKS.handStrength && <BlockHandStrength ref={blocks.handStrength} />}
        {config.ENABLED_BLOCKS.winningHand && <BlockWinningHand ref={blocks.winningHand} />}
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
