import React, { useCallback, useRef, useMemo } from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { config } from '@config'

import {
  BlockDealCards,
  BlockDealers,
  BlockBankChips,
  BlockUserChips,
  BlockOpenCards,
  BlockWinners,
  BlockTimings,
  BlockTimeExtra,
  BlockPlayers,
  BlockEmojis,
  BlockChatsBubble,
  BlockDetails,
  BlockRit,
  BlockStatuses,
  BlockPlayerHandStrength,
} from '../blocks'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view-new.config'
import { PlayerPoints } from './use-game-points'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Logger } from '@services'
import { useStores } from '@models'

export const FADE_DURATION = 200 // Should be same as blocker show/hide duration

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
    // zIndex: 1000, // Fix zIndex on Android, iOS = fine
  } as ViewStyle,

  Seat: {
    zIndex: Z_INDEX_BLOCKS.PLAYER
  },

})

export const useGameBlocks = (table: PokerTableView, gameState, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef) => {
  const blocksRef = useRef(null)
  const blocksVisibility = useSharedValue(0)
  const store = useStores()

  const blocks = {
    dealCards: useRef(null),
    bankChips: useRef(null),
    userChips: useRef(null),
    openCards: useRef(null),
    player: useRef(null),
    timing: useRef(null),
    timeExtra: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null),
    handStrength: useRef(null),
    winningHand: useRef(null),
    details: useRef(null),
    rit: useRef(null),
    status: useRef(null),
    handStrengthMeter: useRef(null),
  }

  const onPlayerImagePress = useCallback(seatId => {
    // Logger.error('onPlayerImagePress seatId: ', seatId, gameState.userSeats)
    const seatInfo = gameState.userSeats.find((user: any) => user.seatId === seatId && user.state !== 'reserved')
    // Logger.error('onPlayerImagePress seatInfo: ', seatInfo, gameState.userSeats)
    Logger.info({ seatId, userSeats: gameState?.userSeats, seatInfo })
    if (!seatInfo) {
      if (!table.userSeated && !gameState.isTourney) {
        Logger.info('BUY_IN SHOW', modals?.buyIn?.current)
        // modals?.buyIn?.current && modals.buyIn.current.show(gameStateRef.current, seatId, false, currentTableIndex)
        modals?.buyIn?.current && modals.buyIn.current.show(gameState, seatId, false, table.tableIndex)
      }
    } else {
      Logger.info('PLAYER_DETAILS SHOW', modals?.buyIn?.current)
      sharedComponents?.playerDetails?.current.show(seatId, gameState)
    }
  }, [table])

  const onCardPress = useCallback(async (seatId: number, showCardDetails: any) => {
    if (table.userSeated && gameState.userSeatId === seatId) {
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
      blocksVisibility.value = withTiming(1, { duration }, function() { runOnJS(resolve)(null) })
    })
  }

  const hideBlocks = (duration = FADE_DURATION) => {
    return new Promise((resolve) => {
      blocksVisibility.value = withTiming(0, { duration }, function() { runOnJS(resolve)(null) })
    })
  }

  const containerStyle = useAnimatedStyle(() => ({
    opacity: blocksVisibility.value
  }))

  const shiftSeatsContainerStyle = useAnimatedStyle(() => ({
    opacity: points.emergenceTimeline.value
  }))

  const cachedBlocks = useMemo(() => {
    return (
      <Animated.View ref={blocksRef} style={[styles.Container, containerStyle]} onLayout={onBlocksLayout}>
        {store.AppStaticConfigStore.blockTimeExtraEnabled && <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} />}
        {store.AppStaticConfigStore.blockHandStrengthEnabled && <BlockPlayerHandStrength ref={blocks.handStrength} duration={DURATION_BLOCKS}/>}
        {store.AppStaticConfigStore.blockDetailsEnabled && <BlockDetails ref={blocks.details} duration={DURATION_BLOCKS} table={table}/>}
        {store.AppStaticConfigStore.blockRitEnabled && !gameState?.isTourney && <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS}/>}
        {store.AppStaticConfigStore.blockBankChipsEnabled && <BlockBankChips ref={blocks.bankChips} points={points} duration={DURATION_BLOCKS}/>}
        {store.AppStaticConfigStore.blockOpenCardsEnabled && <BlockOpenCards ref={blocks.openCards} points={points} duration={DURATION_BLOCKS}/>}
        <Animated.View style={[styles.Container, styles.Seat, shiftSeatsContainerStyle]}>
          {store.AppStaticConfigStore.blockDealersEnabled && <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} />}
          {store.AppStaticConfigStore.blockDealCardsEnabled && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} onCardPress={onCardPress}/>}
          {store.AppStaticConfigStore.blockUserChipsEnabled && <BlockUserChips ref={blocks.userChips} points={points} duration={DURATION_BLOCKS}/>}
          {store.AppStaticConfigStore.blockPlayersEnabled && <BlockPlayers ref={blocks.player} points={points} duration={DURATION_BLOCKS} onPress={onPlayerImagePress}/>}
          {store.AppStaticConfigStore.blockTimingsEnabled && <BlockTimings ref={blocks.timing} points={points} duration={DURATION_BLOCKS}/>}
          {store.AppStaticConfigStore.blockWinnersEnabled && <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS}/>}
        </Animated.View>
        {store.AppStaticConfigStore.blockChatsBubbleEnabled && <BlockChatsBubble ref={blocks.chatBubble} points={points} duration={DURATION_BLOCKS}/>}
        {store.AppStaticConfigStore.blockEmojisEnabled && <BlockEmojis ref={blocks.emoji} points={points} duration={DURATION_BLOCKS} />}
        {store.AppStaticConfigStore.bockStatusesEnabled && <BlockStatuses ref={blocks.status} points={points} duration={DURATION_BLOCKS} />}
      </Animated.View>
    )
  }, [])

  return {
    ...blocks,
    showBlocks,
    hideBlocks,
    renderBlocks: () => cachedBlocks
  }

}
