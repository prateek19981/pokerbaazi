import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import {
  BlockBankChips,
  BlockChatsBubble,
  BlockDealCards,
  BlockDealers,
  BlockDetails,
  BlockEmojis,
  BlockRabbitCards,
  BlockOpenCards,
  BlockOpenCardsTutorial,
  BlockPlayers,
  BlockRit,
  BlockStatuses,
  BlockTimeExtra,
  BlockTimings,
  BlockUserChips,
  BlockWinners,
} from '../blocks'
import { useStores } from '@models'
import { Device, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view.config'
import { PlayerPoints } from './use-game-points'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Logger } from '@services'
import { TableTopUpButton } from '../components/table-top-up-button/table-top-up-button'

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

export const useGameBlocks = (table: PokerTableView, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef) => {
  const blocksRef = useRef(null)
  // const blocksVisibility = useSharedValue(0, true)
  const blocksNotInitialized = useSharedValue(true, true)

  const store = useStores()

  const blocks = {
    dealCards: useRef(null),
    bankChips: useRef(null),
    userChips: useRef(null),
    rabbitCards: useRef(null),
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
    if (!table.isTableClosed && !table.isTutorial) {
      const gameState = table?.c?.gameState

      const seatInfo = gameState?.userSeats.find((user: any) => user.seatId === seatId && user.state !== 'reserved')
      Logger.info({ seatId, userSeats: gameState?.userSeats, seatInfo })
      if (!seatInfo) {
        if (!table.userSeated && !gameState?.isTourney) {
          Logger.info('BUY_IN SHOW', modals?.buyIn?.current)
          trackCustomEventFirebase(TRACK_EVENTS.SEAT_SELECTED, store.AuthStore, {
            bigBlind: gameState.gameBigBlind
          })
          modals?.buyIn?.current && modals.buyIn.current.show(gameState, seatId, false, table.tableIndex)
        }
      } else {
        Logger.info('PLAYER_DETAILS SHOW', modals?.buyIn?.current)
        sharedComponents?.playerDetails?.current.show(seatId, gameState)
      }
    }
  }, [table])

  const onCardPress = useCallback(async (seatId: number, showCardDetails: any) => {
    if (table.isTutorial) {
      return false
    }
    const gameState = table?.c?.gameState
    if (table.userSeated && gameState?.userSeatId === seatId) {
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
    // return new Promise((resolve) => {
    //   blocksVisibility.value = withTiming(1, { duration }, function() { runOnJS(resolve)(null) })
    //   blocksNotInitialized.value = false
    // })
    blocksNotInitialized.value = false
  }

  const hideBlocks = (duration = FADE_DURATION) => {
    // return new Promise((resolve) => {
    //   blocksVisibility.value = withTiming(0, { duration }, function() { runOnJS(resolve)(null) })
    //   blocksNotInitialized.value = true
    // })
    blocksNotInitialized.value = true
  }

  // const containerStyle = useAnimatedStyle(() => ({
  //   opacity: blocksVisibility.value
  // }))
  //
  // const shiftSeatsContainerStyle = useAnimatedStyle(() => ({
  //   opacity: points.emergenceTimeline.value
  // }))

  const cachedBlocks = useMemo(() => {
    const gameState = table?.c?.gameState
    const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

    return (
      <View ref={blocksRef} style={styles.Container} onLayout={onBlocksLayout}>
        {(Device.isRelease || gameTableComponentsConfig.blockTimeExtra) && <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
        {(Device.isRelease || gameTableComponentsConfig.blockDetails) && <BlockDetails ref={blocks.details} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockRit) && !gameState?.isTourney && <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockRabbitCards) && store.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled && !table?.isTutorial && !table?.isZoom && <BlockRabbitCards ref={blocks.rabbitCards} table={table} duration={DURATION_BLOCKS} />}
        {(Device.isRelease || gameTableComponentsConfig.blockOpenCards) && !table?.isTutorial && <BlockOpenCards ref={blocks.openCards} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockOpenCards) && table?.isTutorial && <BlockOpenCardsTutorial ref={blocks.openCards} points={points} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
        <View style={[styles.Container, styles.Seat]}>
          {(Device.isRelease || gameTableComponentsConfig.blockDealers) && <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockDealCards) && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} table={table} onCardPress={onCardPress} blocksNotInitialized={blocksNotInitialized} enableCardFan={Device.isRelease ? Device.isAndroid : gameTableComponentsConfig.blockDealCardsFan}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockUserChips) && <BlockUserChips ref={blocks.userChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && <BlockPlayers ref={blocks.player} points={points} duration={DURATION_BLOCKS} onPress={onPlayerImagePress} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockTimings) && <BlockTimings ref={blocks.timing} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockWinners) && <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockBankChips) && <BlockBankChips ref={blocks.bankChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
          {/* Moving TopUp Button from PokerTableViewNew(parent's sibling) to blocks
          to fix winning percentage and hole cards ui coming below topUp button */}
          <TableTopUpButton sharedComponents={sharedComponents} table={table} />
        </View>
        {(Device.isRelease || gameTableComponentsConfig.blockChatsBubble) && <BlockChatsBubble ref={blocks.chatBubble} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockEmojis) && <BlockEmojis ref={blocks.emoji} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockStatuses) && <BlockStatuses ref={blocks.status} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
      </View>
    )
  }, [])

  return {
    ...blocks,
    showBlocks,
    hideBlocks,
    renderBlocks: () => cachedBlocks
  }

}
