import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import {
  BlockBankChips,
  BlockBankChipsRef,
  BlockChatsBubble,
  BlockChatsBubbleRef,
  BlockDealCards,
  BlockDealCardsRef,
  BlockDealers,
  BlockDealersRef,
  BlockDetails,
  BlockEmojis,
  BlockEmojisRef,
  BlockOpenCards,
  BlockPlayerPlaceholder,
  BlockPlayerPlaceholderRef,
  BlockPlayers,
  BlockPlayersRef,
  BlockRabbitCards,
  BlockRit,
  BlockTimeExtra,
  BlockTimings,
  BlockTimingsRef,
  BlockUserChips,
  BlockUserChipsRef,
  BlockWinners,
} from '../blocks'
import { useStores } from '@models'
import { animateTiming, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view.config'
import { PlayerPoints } from './use-game-points'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Logger } from '@services'

const FADE_DURATION = 500

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    /** Fix zIndex on Android, iOS is fine **/
    // zIndex: 1000,
  } as ViewStyle,

  Seat: {
    zIndex: Z_INDEX_BLOCKS.PLAYER
  },

})

export const useGameBlocks = (table: PokerTableView, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef) => {
  const blocksRef = useRef(null)
  const blockPlaceholderRef = useRef<BlockPlayerPlaceholderRef>(null)

  const blocksNotInitialized = useSharedValue(true, true)
  const showBlocksValue = useSharedValue(0, true)

  const blocksContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: showBlocksValue.value,
    }
  })

  const store = useStores()
  const supportBezel = store.AppStaticConfigStore?.highlightCardsConfig?.enabledGameIds?.includes(table.gameId)

  const blocks = {
    dealCards: useRef<BlockDealCardsRef>(null),
    bankChips: useRef<BlockBankChipsRef>(null),
    userChips: useRef<BlockUserChipsRef>(null),
    rabbitCards: useRef(null),
    openCards: useRef(null),
    player: useRef<BlockPlayersRef>(null),
    timing: useRef<BlockTimingsRef>(null),
    timeExtra: useRef(null),
    winner: useRef(null),
    dealer: useRef<BlockDealersRef>(null),
    chatBubble: useRef<BlockChatsBubbleRef>(null),
    emoji: useRef<BlockEmojisRef>(null),
    handStrength: useRef(null),
    winningHand: useRef(null),
    details: useRef(null),
    rit: useRef(null),
    handStrengthMeter: useRef(null),
  }

  const onPlayerImagePress = useCallback(seatId => {
    if (!table.isTableClosed) {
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
        sharedComponents?.userInfo?.current.show(seatId, table)
        // sharedComponents?.playerDetails?.current.show(seatId, gameState)

      }
    }
  }, [table])

  const onCardPress = useCallback(async (seatId: number, showCardDetails: any) => {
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

  const showBlocks = useRef(() => {
    blocksNotInitialized.value = false
  }).current

  const hideBlocks = useRef(() => {
    blocksNotInitialized.value = true
  }).current

  const showHideBlocks = useRef(async (value: boolean, animate = true) => {
    if (!value && !animate) {
      cancelAnimation(showBlocksValue)
      showBlocksValue.value = 0
    } else {
      const toValue = value ? 1 : 0
      if (!animate) {
        showBlocksValue.value = toValue
      } else {
        await animateTiming(showBlocksValue, toValue, { duration: FADE_DURATION })
      }
    }
  }).current

  const showPlaceholder = useRef((userData) => {
    blockPlaceholderRef.current?.setUsername(userData.username)
    blockPlaceholderRef.current?.setAvatar(userData.avatarId)
    blockPlaceholderRef.current?.setBalance(userData.stake)
    blockPlaceholderRef.current?.setVisibility(true)
  }).current

  const hidePlaceholder = useRef(() => {
    blockPlaceholderRef.current?.setVisibility(false)
  }).current

  const cachedBlocks = useMemo(() => {

    const gameState = table?.c?.gameState
    const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

    return (
      <>
        {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && table?.isZoom && <BlockPlayerPlaceholder points={points} ref={blockPlaceholderRef} />}
        <Animated.View ref={blocksRef} style={[styles.Container, blocksContainerStyle]} onLayout={onBlocksLayout}>
          {(Device.isRelease || gameTableComponentsConfig.blockTimeExtra) && <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
          {(Device.isRelease || gameTableComponentsConfig.blockDetails) && <BlockDetails ref={blocks.details} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockRit) && !gameState?.isTourney && <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockRabbitCards) && store.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled && !table?.isZoom && <BlockRabbitCards ref={blocks.rabbitCards} table={table} duration={DURATION_BLOCKS} />}
          {(Device.isRelease || gameTableComponentsConfig.blockOpenCards) && <BlockOpenCards ref={blocks.openCards} blocksNotInitialized={blocksNotInitialized} supportBezel={supportBezel} />}
          <View style={[styles.Container, styles.Seat]}>
            {(Device.isRelease || gameTableComponentsConfig.blockWinners) && <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
            {(Device.isRelease || gameTableComponentsConfig.blockDealers) && <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
            {(Device.isRelease || gameTableComponentsConfig.blockUserChips) && <BlockUserChips ref={blocks.userChips} points={points} blocksNotInitialized={blocksNotInitialized}/>}
            {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && <BlockPlayers ref={blocks.player} points={points} duration={DURATION_BLOCKS} onPress={onPlayerImagePress} blocksNotInitialized={blocksNotInitialized}/>}
            {(Device.isRelease || gameTableComponentsConfig.blockTimings) && <BlockTimings ref={blocks.timing} points={points} blocksNotInitialized={blocksNotInitialized}/>}
            {(Device.isRelease || gameTableComponentsConfig.blockBankChips) && <BlockBankChips ref={blocks.bankChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} table={table} />}
            {(Device.isRelease || gameTableComponentsConfig.blockDealCards) && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} onCardPress={onCardPress} blocksNotInitialized={blocksNotInitialized} enableCardFan={Device.isRelease ? Device.isAndroid : gameTableComponentsConfig.blockDealCardsFan}/>}
          </View>
          {(Device.isRelease || gameTableComponentsConfig.blockChatsBubble) && <BlockChatsBubble ref={blocks.chatBubble} points={points} blocksNotInitialized={blocksNotInitialized}/>}
          {(Device.isRelease || gameTableComponentsConfig.blockEmojis) && <BlockEmojis ref={blocks.emoji} points={points} blocksNotInitialized={blocksNotInitialized}/>}
        </Animated.View>
      </>
    )
  }, [])

  return {
    ...blocks,
    showBlocks,
    hideBlocks,
    showHideBlocks,
    showPlaceholder,
    hidePlaceholder,
    renderBlocks: () => cachedBlocks
  }

}
