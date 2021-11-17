import React, { useCallback, useRef, useMemo, useEffect } from 'react'
import { Animated, StyleSheet, ViewStyle } from 'react-native'

import { config } from '@config'
import { Sentry } from '@services'

import {
  BlockChatBubble,
  BlockDealCards,
  BlockDealer,
  BlockEmoji,
  BlockMoveChips,
  BlockOpenCards,
  BlockTiming,
  BlockWinner,
  BlockHandStrength,
  BlockBountyChips,
  BlockDetails,
  BlockRit,
  BlockThrowObjects,
} from '../blocks'

import { DURATION_BLOCKS } from '../poker-table-view.config'
import { PokerTableView } from '../../../models/poker-tables/poker-table-view'
import { PlayerPoints } from './use-game-points'
import { BlockPlayer } from '../blocks/block-player/block-player'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export const FADE_DURATION = 200 // Should be same as blocker show/hide duration
export interface BlocksCommonValues{
  values: {
    isTourney: boolean
    isPLO6: boolean
    currentUserSeated: boolean
    isAnonymousTable: boolean
    seatsTaken: any[]
  },
  animatedValues: {
    isTourney: Animated.Value
    isPLO6: Animated.Value
    currentUserSeated: Animated.Value
    isAnonymousTable: Animated.Value
    seatsTaken: Animated.Value[]
    opacity: Animated.Value
  }
}

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  } as ViewStyle
})

export const useGameBlocks = (table: PokerTableView, gameState, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef, tableIndex: number) => {

  const blocksRef = useRef(null)
  const blockerVisible = useRef(false)
  const gameStateRef = useRef(gameState)
  const currentTableIndex = useRef(tableIndex)

  const blocksCommonValues = useRef({
    values: {
      isTourney: false,
      isPLO6: false,
      currentUserSeated: false,
      isAnonymousTable: false,
      seatsTaken: []
    },
    animatedValues: {
      isTourney: new Animated.Value(0),
      isPLO6: new Animated.Value(0),
      currentUserSeated: new Animated.Value(0),
      isAnonymousTable: new Animated.Value(0),
      seatsTaken: new Array(8).fill(0).map(_ => new Animated.Value(0)),
      opacity: new Animated.Value(0)
    }
  }).current

  const setCurrentUserSeated = useRef((isSeated: boolean) => {
    if (isSeated !== blocksCommonValues.values.currentUserSeated) {
      blocksCommonValues.values.currentUserSeated = isSeated
      Animated.timing(blocksCommonValues.animatedValues.currentUserSeated, {
        toValue: isSeated ? 1 : 0,
        duration: 50,
        useNativeDriver: true,
      }).start()
    }
  }).current

  const setTourney = useRef((isTourney: boolean) => {
    blocksCommonValues.values.isTourney = isTourney
    blocksCommonValues.animatedValues.isTourney.setValue(isTourney ? 1 : 0)
  }).current

  const setAnonymousTable = useRef((isAnonymous: boolean) => {
    blocksCommonValues.values.isAnonymousTable = isAnonymous
    blocksCommonValues.animatedValues.isAnonymousTable.setValue(isAnonymous ? 1 : 0)
  }).current

  const setPLO6 = useRef((isPLO6: boolean) => {
    blocksCommonValues.values.isPLO6 = isPLO6
    blocksCommonValues.animatedValues.isPLO6.setValue(isPLO6 ? 1 : 0)
  }).current

  const blocks = {
    dealCards: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    player: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null),
    throwObjects: useRef(null),
    handStrength: useRef(null),
    winningHand: useRef(null),
    details: useRef(null),
    rit: useRef(null),
    handStrengthMeter: useRef(null),
    commonValues: {
      current: {
        setCurrentUserSeated,
        setTourney,
        setAnonymousTable,
        setPLO6
      }
    },
    bountyChips: useRef(null)
  }

  const onPlayerImagePress = useCallback(seatId => {
    const seatInfo = gameStateRef.current.state.userSeats.find((user: any) => user.seatId === seatId)
    if (!seatInfo) {
      if (!table.userSeated && !gameStateRef.current.state.isTourney) {
        if (!modals?.buyIn?.current) {
          Sentry.log(`Screen: poker-table-main, method: onPlayerImagePress, ref: modals.buyIn.current, refValue: ${modals}`)
        }
        modals?.buyIn?.current && modals.buyIn.current.show(gameStateRef.current, seatId, false, currentTableIndex)
      }
    } else {
      if (!sharedComponents?.playerDetails?.current) {
        Sentry.log(`Screen: poker-table-main, method: onPlayerImagePress, ref: sharedComponents.playerDetails.current, refValue: ${sharedComponents}`)
      }
      sharedComponents?.playerDetails?.current && sharedComponents.playerDetails.current.show(seatId, gameStateRef.current)
    }
  }, [table])

  const onCardPress = useCallback(async (seatId: number, showCardDetails: any) => {
    if (table.userSeated && gameStateRef.current.state.userSeatId === seatId) {
      await table.c.setShowCards(showCardDetails)
      return true
    } else {
      onPlayerImagePress(seatId)
      return false
    }

  }, [table])

  const onBlocksLayout = useCallback(() => {
    blocksRef.current.measure(() => table.setBlocksReady(true))
  }, [table])

  const showBlocks = (duration = FADE_DURATION) => {
    return new Promise((resolve) => {
      blockerVisible.current = true
      Animated.timing(blocksCommonValues.animatedValues.opacity, {
        toValue: 1,
        duration: duration,
        useNativeDriver: true,
      }).start(resolve)
    })
  }

  const hideBlocks = (duration = FADE_DURATION) => {
    return new Promise((resolve) => {
      table.setBlocksVisible(false)
      blockerVisible.current = false
      Animated.timing(blocksCommonValues.animatedValues.opacity, {
        toValue: 0,
        duration: duration,
        useNativeDriver: true,
      }).start(resolve)
    })
  }

  useEffect(() => {
    currentTableIndex.current = tableIndex
  }, [tableIndex])

  useEffect(() => {
    gameStateRef.current = gameState
  }, [gameState?.state])

  const cachedBlocks = useMemo(() => {
    return table.pointsReady && (
      <Animated.View ref={blocksRef} style={styles.Container} onLayout={onBlocksLayout}>
        {config.ENABLED_BLOCKS.moveChips && <BlockMoveChips ref={blocks.moveChips} points={points} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.openCards && <BlockOpenCards ref={blocks.openCards} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.winner && <BlockWinner ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.player && <BlockPlayer ref={blocks.player} points={points} onPress={onPlayerImagePress} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.timing && <BlockTiming ref={blocks.timing} points={points} duration={DURATION_BLOCKS} onTimerPress={onPlayerImagePress} sharedComponents={sharedComponents} tableIndex={currentTableIndex}/>}
        {config.ENABLED_BLOCKS.dealCards && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} onCardPress={onCardPress} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.dealer && <BlockDealer ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.chatBubble && <BlockChatBubble ref={blocks.chatBubble} points={points} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.emoji && <BlockEmoji ref={blocks.emoji} points={points} onPress={onPlayerImagePress} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.throwingObjects && <BlockThrowObjects ref={blocks.throwObjects} points={points} onPress={onPlayerImagePress} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.handStrength && <BlockHandStrength ref={blocks.handStrength} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.details && <BlockDetails ref={blocks.details} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.rit && !gameState.state?.isTourney && <BlockRit ref={blocks.rit} points={points} blocksCommonValues={blocksCommonValues}/>}
        {config.ENABLED_BLOCKS.bountyChips && gameState.state?.isTourney && <BlockBountyChips ref={blocks.bountyChips} duration={DURATION_BLOCKS} points={points} blocksCommonValues={blocksCommonValues}/>}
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
