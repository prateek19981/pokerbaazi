import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import {
  BlockBankChips,
  BlockChatsBubble,
  BlockDetails,
  BlockEmojis,
  BlockOpenCardsTutorial,
  BlockRit,
  BlockStatuses,
  BlockTimeExtra,
  BlockTimings,
  BlockWinners,
  BlockDealCardsTutorial,
  BlockUserChipsTutorial,
  BlockDealersTutorial,
  BlockPlayersTutorial
} from '../blocks'
import { useStores } from '@models'
import { Device } from '@utils'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view-tutorial.config'
import { PlayerPoints } from './use-game-points'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { Logger } from '@services'

const FADE_DURATION = 200 // Should be same as blocker show/hide duration

export const ACTIVE_LISTENERS_SEAT_ID = {
  showSmily: 0,
  opponentDetails: 4
}

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Seat: {
    zIndex: Z_INDEX_BLOCKS.PLAYER
  },
})

export const useGameBlocksTutorial = (table: PokerTableView, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef) => {
  const blocksRef = useRef(null)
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
    if (!table.isTableClosed) {
      const gameState = table?.c?.gameState
      const { currentlyActiveListenerTutorial } = store.AppStateStore

      if (ACTIVE_LISTENERS_SEAT_ID[currentlyActiveListenerTutorial] === seatId) {
        modals?.tutorialPlayerDetails?.current.show(seatId, gameState)
      }
    }
  }, [table])

  const onBlocksLayout = useCallback(() => {
    blocksRef.current.measure(() => table.setBlocksReady(true))
  }, [table])

  const showBlocks = (duration = FADE_DURATION) => {
    blocksNotInitialized.value = false
  }

  const hideBlocks = (duration = FADE_DURATION) => {
    blocksNotInitialized.value = true
  }

  const cachedBlocks = useMemo(() => {
    const gameState = table?.c?.gameState
    const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

    return (
      <View ref={blocksRef} style={styles.Container} onLayout={onBlocksLayout}>
        {(Device.isRelease || gameTableComponentsConfig.blockTimeExtra) && <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
        {(Device.isRelease || gameTableComponentsConfig.blockDetails) && <BlockDetails ref={blocks.details} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockRit) && !gameState?.isTourney && <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockOpenCards) && <BlockOpenCardsTutorial ref={blocks.openCards} points={points} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && <BlockPlayersTutorial ref={blocks.player} points={points} duration={DURATION_BLOCKS} onPress={onPlayerImagePress} blocksNotInitialized={blocksNotInitialized}/>}
        <View style={[styles.Container, styles.Seat]}>
          {(Device.isRelease || gameTableComponentsConfig.blockTimings) && <BlockTimings ref={blocks.timing} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        </View>
        {(Device.isRelease || gameTableComponentsConfig.blockWinners) && <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockDealers) && <BlockDealersTutorial ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockBankChips) && <BlockBankChips ref={blocks.bankChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockDealCards) && <BlockDealCardsTutorial ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} table={table} blocksNotInitialized={blocksNotInitialized} enableCardFan={Device.isRelease ? Device.isAndroid : gameTableComponentsConfig.blockDealCardsFan}/>}
        {(Device.isRelease || gameTableComponentsConfig.blockUserChips) && <BlockUserChipsTutorial ref={blocks.userChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>}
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
