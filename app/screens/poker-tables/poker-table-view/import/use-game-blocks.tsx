import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { ACTIVE_AVATAR } from '@constants'
import { PokerTableType, useStores } from '@models'
import { Logger } from '@services'
import { animateTiming, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

import {
  BlockBankChips,
  BlockBankChipsRef,
  BlockChatsBubble,
  BlockChatsBubbleRef,
  BlockDealCards,
  BlockDealCardsRef,
  BlockDealers,
  BlockDealersRef,
  BlockDealsStatus,
  BlockDealsStatusRef,
  BlockDetails,
  BlockDetailsNew,
  BlockDetailsNewRef,
  BlockEmojis,
  BlockEmojisRef,
  BlockLeaderboard,
  BlockLeaderboardRef,
  BlockOpenCards,
  BlockOpenCardsRef,
  BlockPersonalizedTargets,
  BlockPersonalizedTargetsRef,
  BlockAllInClub,
  BlockPlayerPlaceholder,
  BlockPlayerPlaceholderRef,
  BlockPlayers,
  BlockPlayersRef,
  BlockRabbitCards,
  BlockRabbitCardsRef,
  BlockRit,
  BlockSplashThePot,
  BlockSplashThePotRef,
  BlockTimeExtra,
  BlockTimings,
  BlockTimingsRef,
  BlockTournamentStart,
  BlockTournamentStartRef,
  BlockUserChips,
  BlockUserChipsRef,
  BlockWinners,
  BlockWinnersRef,
  BlockTourneyMicroNotificationRef,
  BlockTourneyMicroNotification
} from '../blocks'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view.config'
import { PlayerPoints } from './use-game-points'

const FADE_DURATION = 500

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
    /** Fix zIndex on Android, iOS is fine **/
    // zIndex: 1000,
  } as ViewStyle,

  Seat: {
    zIndex: Z_INDEX_BLOCKS.PLAYER
  }

})

export interface IBlockPlaceholderData {
  stake: string
  username: string
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
}

export const useGameBlocks = (table: PokerTableType, points: PlayerPoints, modals, sharedComponents: SharedComponentsRef) => {
  const blocksRef = useRef<View>(null)
  const blockPlaceholderRef = useRef<BlockPlayerPlaceholderRef>(null)

  const blocksNotInitialized = useSharedValue(true, true)
  const showBlocksValue = useSharedValue(0, true)

  const blocksContainerStyle = useAnimatedStyle(() => ({
    opacity: showBlocksValue.value
  }))

  const store = useStores()

  const blocks = {
    dealCards: useRef<BlockDealCardsRef>(null),
    bankChips: useRef<BlockBankChipsRef>(null),
    userChips: useRef<BlockUserChipsRef>(null),
    rabbitCards: useRef<BlockRabbitCardsRef>(null),
    openCards: useRef<BlockOpenCardsRef>(null),
    player: useRef<BlockPlayersRef>(null),
    timing: useRef<BlockTimingsRef>(null),
    timeExtra: useRef(null),
    winner: useRef<BlockWinnersRef>(null),
    dealer: useRef<BlockDealersRef>(null),
    chatBubble: useRef<BlockChatsBubbleRef>(null),
    dealsStatus: useRef<BlockDealsStatusRef>(null),
    emoji: useRef<BlockEmojisRef>(null),
    handStrength: useRef(null),
    winningHand: useRef(null),
    details: useRef(null),
    detailsNew: useRef<BlockDetailsNewRef>(null),
    tournamentStart: useRef<BlockTournamentStartRef>(null),
    tournamentStartNew: useRef<BlockTournamentStartRef>(null),
    tourneyMicroNotification: useRef<BlockTourneyMicroNotificationRef>(null),
    rit: useRef(null),
    handStrengthMeter: useRef(null),
    splashThePot: useRef<BlockSplashThePotRef>(null),
    personalizedTargets: useRef<BlockPersonalizedTargetsRef>(null),
    allInClub: useRef<any>(null),
    leaderboard: useRef<BlockLeaderboardRef>(null)
  }

  const onPlayerImagePress = useCallback((seatId: number, lbRank = 0) => {
    if (!table.isTableClosed) {
      const gameState = table?.c?.gameState
      const seatInfo = gameState?.userSeats.find((user: any) => user.seatId === seatId && user.state !== 'reserved')
      Logger.info(`UseGameBlocks::onPlayerImagePress - userSeats: ${JSON.stringify({ seatId, userSeats: gameState?.userSeats, seatInfo })}`)
      if (!seatInfo) {
        if (!table.userSeated && !gameState?.isTourney) {
          Logger.info(`UseGameBlocks::onPlayerImagePress - Show Buy In, modalsBuyIn: ${modals?.buyIn?.current}`)
          trackCustomEventFirebase(TRACK_EVENTS.SEAT_SELECTED, store.AuthStore, { bigBlind: gameState.gameBigBlind })
          modals?.buyIn?.current && modals.buyIn.current.show(gameState, seatId, table.tableIndex, false)
        }
      } else {
        Logger.info(`UseGameBlocks::onPlayerImagePress - Show Player Details, modalsUserInfo: ${sharedComponents?.userInfo?.current}`)
        sharedComponents?.userInfo?.current?.show(seatId, table, lbRank)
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
    blocksRef.current?.measure(() => table.setBlocksReady(true))
  }, [table])

  const showBlocks = useRef(() => {
    blocksNotInitialized.value = false
  }).current

  const hideBlocks = useRef(() => {
    blocksNotInitialized.value = true
  }).current

  const showHideBlocks = useRef(async (value: boolean, animate = true) => {
    Logger.log(`UseGameBlocks::showHideBlocks - value: ${value}, animate: ${animate}`)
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

  const showPlaceholder = useRef((userData: IBlockPlaceholderData) => {
    blockPlaceholderRef.current?.setUsername(userData.username)
    blockPlaceholderRef.current?.setAvatar(userData.avatarId, userData.activeAvatar, userData.avatarExternalImage)
    blockPlaceholderRef.current?.setBalance(userData.stake)
    blockPlaceholderRef.current?.setVisibility(true)
  }).current

  const hidePlaceholder = useRef(() => {
    blockPlaceholderRef.current?.setVisibility(false)
  }).current

  const cachedBlocks = useMemo(() => {

    const gameTableComponentsConfig = store.AppStaticConfigStore.gameTableComponentsConfig

    return (
      <>
        {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && table?.isZoom && <BlockPlayerPlaceholder points={points} ref={blockPlaceholderRef} />}
        <Animated.View ref={blocksRef} style={[styles.Container, blocksContainerStyle]} onLayout={onBlocksLayout}>
          {(Device.isRelease || gameTableComponentsConfig.blockTimeExtra) && <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockDetails) && !table.newGameEngine && <BlockDetails ref={blocks.details} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockDetails) && table.newGameEngine && <BlockDetailsNew ref={blocks.detailsNew} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockRit) && !table?.isTourney && <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
          {(Device.isRelease || gameTableComponentsConfig.blockOpenCards) && <BlockOpenCards ref={blocks.openCards} blocksNotInitialized={blocksNotInitialized} />}
          {(Device.isRelease || gameTableComponentsConfig.blockRabbitCards) && store.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled && (table.newGameEngine && !table?.isZoom) && <BlockRabbitCards ref={blocks.rabbitCards} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockBankChips) && <BlockBankChips ref={blocks.bankChips} points={points} />}
          <View style={[styles.Container, styles.Seat]} pointerEvents={'box-none'}>
            {(Device.isRelease || gameTableComponentsConfig.blockWinners) && <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
            {(Device.isRelease || gameTableComponentsConfig.blockDealers) && <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />}
            {(Device.isRelease || gameTableComponentsConfig.blockDealsStatus) && table.newGameEngine && table.isTourney && <BlockDealsStatus ref={blocks.dealsStatus} points={points} />}
            {(Device.isRelease || gameTableComponentsConfig.blockUserChips) && <BlockUserChips ref={blocks.userChips} points={points} blocksNotInitialized={blocksNotInitialized} />}
            {(Device.isRelease || gameTableComponentsConfig.blockPlayers) && <BlockPlayers ref={blocks.player} points={points} onPress={onPlayerImagePress} blocksNotInitialized={blocksNotInitialized} table={table} />}
            {(Device.isRelease || gameTableComponentsConfig.blockTimings) && <BlockTimings ref={blocks.timing} points={points} blocksNotInitialized={blocksNotInitialized} />}
            {(Device.isRelease || gameTableComponentsConfig.blockDealCards) && <BlockDealCards ref={blocks.dealCards} points={points} duration={DURATION_BLOCKS} onCardPress={onCardPress} blocksNotInitialized={blocksNotInitialized} enableCardFan={Device.isRelease ? Device.isAndroid : gameTableComponentsConfig.blockDealCardsFan} />}
            {(Device.isRelease || gameTableComponentsConfig.blockLeaderboard) && (table.newGameEngine && !table.isTourney) && <BlockLeaderboard ref={blocks.leaderboard} points={points} table={table} />}
          </View>
          {(Device.isRelease || gameTableComponentsConfig.blockChatsBubble) && <BlockChatsBubble ref={blocks.chatBubble} points={points} blocksNotInitialized={blocksNotInitialized} />}
          {(Device.isRelease || gameTableComponentsConfig.blockEmojis) && <BlockEmojis ref={blocks.emoji} points={points} blocksNotInitialized={blocksNotInitialized} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockSplashThePot) && (table.newGameEngine && !table.isTourney) && <BlockSplashThePot ref={blocks.splashThePot} points={points} blocksNotInitialized={blocksNotInitialized} table={table} sharedComponents={sharedComponents} />}
          {(Device.isRelease || gameTableComponentsConfig.blockTournamentStart) && (table.newGameEngine && table.isTourney) && <BlockTournamentStart ref={blocks.tournamentStart} />}
          {(Device.isRelease || gameTableComponentsConfig.tourneyMicroNotification) && (table.newGameEngine && table.isTourney) && <BlockTourneyMicroNotification ref={blocks.tourneyMicroNotification} table={table} points={points} />}

          {(Device.isRelease || gameTableComponentsConfig.blockPersonalizedTargets) && table.newGameEngine && !table.isTourney && !table.isPracticeTable && !table.isPrivateTable && <BlockPersonalizedTargets ref={blocks.personalizedTargets} table={table} />}
          {(Device.isRelease || gameTableComponentsConfig.blockAllInClub) && table.newGameEngine && !table.isTourney && !table.isPracticeTable && !table.isPrivateTable && <BlockAllInClub ref={blocks.allInClub} table={table} />}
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
