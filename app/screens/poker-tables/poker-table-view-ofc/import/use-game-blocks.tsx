import React, { RefObject, useCallback, useEffect, useMemo, useRef } from 'react'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleSheet } from 'react-native'
import { UseGamePoints } from './use-game-points'
import {
  GameButton,
  GameButtonRef,
  GameCards,
  GameCardSelectButtons,
  GameCardSelectButtonsRef,
  GameCardSelectButtonType,
  GameCardsRef,
  GameCardsSwitch,
  GameCardsSwitchRef,
  GameCardSwitchType,
  GameCardTracker,
  GameCardTrackerClient,
  GameCardTrackerRef,
  GameCells,
  GameCellsRef,
  GameCellVars,
  GameDealer,
  GameDealerRef,
  GameDetails,
  GameDetailsRef,
  GameEmojis,
  GameEmojisRef,
  GameFantasyBadges,
  GameFantasyBadgesRef,
  GameFooter,
  GameFooterRef,
  GameMidHandRoyalties,
  GameMidHandRoyaltiesRef,
  GamePlayers,
  GamePlayersRef,
  GamePopupMessage,
  GamePopupMessageRef,
  GameRankMessages,
  GameRankMessagesRef,
  GameTimeExtra,
  GameTimeExtraRef,
  GameTimings,
  GameTimingsRef,
  GameWinners,
  GameWinnersRef,
  IGameCardTrackerClientRef
} from '../blocks'
import { PokerTableViewOFC } from '../../../../models/poker-tables/poker-table-view-ofc'
import { GameModals } from './use-game-modals'

import { animateTiming, AudioPlayer, Device, SoundType } from '@utils'
import { dragInit, sortCards } from '../blocks/game-cards/draggable'
import { GameChatsBubble, GameChatsBubbleRef } from '../blocks/game-chat-bubble/game-chat-bubble'
import { translate } from '@translate'
import { GameStateOFC, Logger } from '@services'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { config } from '@config'
import { useStores } from '@models'
import { View } from 'react-native'
import { BlockAllInClub, BlockPersonalizedTargets, BlockPersonalizedTargetsRef } from '../../poker-table-view/blocks'
import { BlockAllInClubRef } from '../../poker-table-view/blocks/block-all-in-club/block-all-in-club.props'

const FADE_DURATION = 500

const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 0
  }
})

export interface GameBlocks {
  players: RefObject<GamePlayersRef>
  winners: RefObject<GameWinnersRef>
  timings: RefObject<GameTimingsRef>
  dealer: RefObject<GameDealerRef>
  footer: RefObject<GameFooterRef>
  cards: RefObject<GameCardsRef>
  cells: RefObject<GameCellsRef>
  rankMessages: RefObject<GameRankMessagesRef>
  midHandRoyalties: RefObject<GameMidHandRoyaltiesRef>
  button: RefObject<GameButtonRef>
  details: RefObject<GameDetailsRef>
  timeExtra: RefObject<GameTimeExtraRef>
  chatBubble: RefObject<GameChatsBubbleRef>
  emoji: RefObject<GameEmojisRef>
  cardsSwitch: RefObject<GameCardsSwitchRef>
  fantasyBadges: RefObject<GameFantasyBadgesRef>
  cardTracker: RefObject<GameCardTrackerRef>
  cardTrackerClient: RefObject<IGameCardTrackerClientRef>
  cardSelectButtons: RefObject<GameCardSelectButtonsRef>
  popupMessage: RefObject<GamePopupMessageRef>
  personalizedTargets: RefObject<BlockPersonalizedTargetsRef>
  allInClub: RefObject<BlockAllInClubRef>
}

export interface UseGameBlocks extends GameBlocks {
  renderBlocks?: () => React.ReactNode
  showBlocks: () => void
  hideBlocks: () => void
  showHideBlocks: (value: boolean, animate: boolean) => Promise<void>
  handleConfirmPress: (isForceConfirm?: boolean) => void
}

export const useGameBlocks = (table: PokerTableViewOFC, points: UseGamePoints, modals: GameModals, sharedComponents: SharedComponentsRef): UseGameBlocks => {
  const blocksRef = useRef<View>(null)
  const store = useStores()

  const blocksNotInitialized = useSharedValue(true, true)
  const showBlocksValue = useSharedValue(0, true)

  const blocksContainerStyle = useAnimatedStyle(() => ({
    opacity: showBlocksValue.value
  }))

  const blocks: GameBlocks = {
    players: useRef(null),
    winners: useRef(null),
    timeExtra: useRef(null),
    timings: useRef(null),
    dealer: useRef(null),
    footer: useRef(null),
    cards: useRef(null),
    cells: useRef(null),
    rankMessages: useRef(null),
    midHandRoyalties: useRef<GameMidHandRoyaltiesRef>(null),
    button: useRef(null),
    details: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null),
    cardsSwitch: useRef(null),
    fantasyBadges: useRef<GameFantasyBadgesRef>(null),
    cardTracker: useRef(null),
    cardTrackerClient: useRef<IGameCardTrackerClientRef>(null),
    personalizedTargets: useRef<BlockPersonalizedTargetsRef>(null),
    cardSelectButtons: useRef(null),
    popupMessage: useRef(null),
    allInClub: useRef(null)
  }

  const onBlocksLayout = useCallback(() => {
    blocksRef.current?.measure(() => table?.setBlocksReady?.(true))
  }, [table])

  const handleConfirmPress = useCallback((isForceConfirm = false) => {
    const { disabled = [], board = [] } = blocks.cards.current?.getVariables() ?? {}
    const buttonVisible = blocks.button.current?.getConfirmButtonVisibility?.() ?? {}

    if (buttonVisible) {
      blocks.button.current?.setShowHideConfirmButton(false)
      table.connector?.cardArrangeConfirm(disabled, board, isForceConfirm)
    }
  }, [blocks.button, blocks.cards, table.connector])

  const handleReadyPress = useCallback((seatId: number) => table.connector?.readyButton(seatId), [table.connector])

  const handleReturnedPress = useCallback((seatId: number) => table.connector?.sitOut(seatId, false), [table.connector])

  const onSeatPress = useCallback((seatId) => {
    const gameState = table?.connector?.gameState as GameStateOFC
    if (!gameState.userSeated) {
      Logger.info('OFC BUY_IN SHOW')
      modals?.buyIn?.current && modals.buyIn.current.show(table.connector?.gameState, seatId, false, table.tableIndex)
    }
  }, [modals.buyIn, table.connector?.gameState, table.tableIndex])

  const showCardSelectButtons = useRef(() => {
    // update GameCardSelectButtons icon
    const userCards = blocks.cards.current?.getUserBoard()
    Array(3)
      .fill(0)
      .forEach((_, index) => {
        const maxCard = index === 2 ? 3 : 5
        const cards = userCards?.slice(index * 5, index * 5 + maxCard)

        if (cards?.some?.((card) => card?.active)) {
          blocks.cardSelectButtons.current?.show(index, 'cross')
        } else {
          blocks.cardSelectButtons.current?.hide(index)
        }
      })
  }).current

  const onDrag = useRef((dragged) => {
    if (dragged?.length) {
      let sendCardArrangeRequest = true
      dragged.forEach(card => {
        if (card.from.col === card.to.col && card.from.row === card.to.row) {
          sendCardArrangeRequest = false
        }
      })
      sendCardArrangeRequest && table.connector?.cardArrange(dragged)
    }
    showCardSelectButtons()
  }).current

  const showFirstDealTip = useRef(() => {
    if (store.AppStateStore.showOFCTipAutomaticPlacement) {
      const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
      const message = ofcTipConfig?.ofcTipAutoPlacementMessage || translate('ofc.cardsAutoPlaced')
      blocks.popupMessage.current?.show(message, true, 5000)
      store.AppStateStore.updateOFCTipAutomaticPlacementCount()
    }
  }).current

  const onDragFinalize = useRef((showButton: boolean, showPopup = false) => {
    const buttonVisible = blocks.button.current?.getConfirmButtonVisibility?.()

    if (buttonVisible && showButton && showPopup && !table?.isFantasyHand) {
      blocks.popupMessage.current?.show(translate('ofc.invalidDragMessage'))
    }

    if (showButton) {
      blocks.button.current?.setShowHideConfirmButton(true)
    } else {
      blocks.button.current?.setShowHideConfirmButton(false)
      blocks.button.current?.hideAllButtons()
    }
  }).current

  const dragBeginCallback = useRef(() => {
    blocks.popupMessage.current?.show(translate('ofc.cardsRevealingShortly'), false)
  }).current

  const onPlayerImagePress = useCallback((seatId, lbRank = 0) => {
    const gameState = table?.connector?.gameState
    const seatInfo = gameState?.userSeats?.find((user: { seatId: number; state: string }) => user.seatId === seatId && user.state !== 'reserved')
    Logger.info(`onPlayerImagePress seatId-${seatId} | gameState${JSON.stringify(gameState)} seatInfo-${seatInfo}`)
    if (!seatInfo) {
      onSeatPress(seatId)
    } else {
      Logger.info('OFC PLAYER_DETAILS SHOW')
      sharedComponents?.userInfo?.current?.show(seatId, table, lbRank)
    }
  }, [onSeatPress, sharedComponents?.userInfo, table])

  const handleCardsSwitchPress = useCallback((type: GameCardSwitchType) => {
    sortCards(table.roomId, type)
    blocks.cards.current?.resetTappedCards()
  }, [blocks.cards, table.roomId])

  const showBlocks = (): void => {
    blocksNotInitialized.value = false
  }

  const hideBlocks = (): void => {
    blocksNotInitialized.value = true
  }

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

  const handleCardTap = useRef((tappedCards: number) => {

    if (tappedCards <= 0) {
      showCardSelectButtons()
      return
    }

    const userCards = blocks.cards.current?.getUserBoard()
    const counter = { 0: 0, 1: 0, 2: 0, 3: 0 }
    userCards?.forEach((card) => {
      if (card) {
        const row = card?.row ?? 0
        counter[row]++
      }
    })

    for (const r in counter) {
      const row = Number(r) - 1
      if (row >= 0) {
        const maxCards = row === 2 ? 3 : 5

        const availableCells = maxCards - counter[row + 1]
        if (availableCells >= tappedCards) {
          blocks.cardSelectButtons.current?.show(row, 'tick')
        } else {
          // check if can show cross button else hide
          const cards = userCards?.slice(row * 5, row * 5 + maxCards)
          if (cards?.some?.((card) => card?.active)) {
            blocks.cardSelectButtons.current?.show(row, 'cross')
          } else {
            blocks.cardSelectButtons.current?.hide(row)
          }
        }
      }
    }
  }).current

  const handleCardSelectButtonPress = useRef((row: number, type: GameCardSelectButtonType) => {
    if (type === 'tick') {
      blocks.cards.current?.dropTappedCards(row + 1)
    } else {
      blocks.cards.current?.dropBoardCards(row + 1, () => {
        // hide Confirm button
        blocks.button.current?.setShowHideConfirmButton(false)
      })
    }
  }).current

  const handleVariantPress = useRef((type) => {
    const handStrength = table.connector?.gameState.fantasy?.[type]
    if (handStrength && handStrength.length > 0) {
      const handStrengthNew = table.connector?.gameState.fantasy[type]

      // remove first handStrength item and put at end
      // this will show next cards on next time footer click
      const cards = handStrengthNew.shift()
      handStrengthNew.push(cards)
      blocks.cards.current?.tapCards(cards)
      handleCardTap(cards.length)
    }
  }).current

  const play = useRef(async (sound: SoundType, force = false) => {
    try {
      if (table.isAudible && !store.isAppMinimized && config.ENABLE_AUDIO) {
        await AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      Logger.error(`Cannot play sound: ${err}`, err)
    }
  }).current

  useEffect(() => {
    const cells = blocks.cells.current?.pickedCells()[0].map((cell) => cell.getVariables?.()) as GameCellVars[]
    const bottomCells = blocks.cells.current?.bottomCells().map((cell) => cell.getVariables?.()) as GameCellVars[]
    dragInit(table?.roomId, cells, bottomCells)
  }, [blocks.cells, table?.roomId])

  const cachedBlocks = useMemo(() => {

    const { enableCardTracker = false, enableCardTrackerClient, enableFirstDealPlacement = false } = store.AppStaticConfigStore.ofcGameConfig || {}

    return (
      <Animated.View ref={blocksRef} onLayout={onBlocksLayout} style={[styles.Container, blocksContainerStyle]} pointerEvents="box-none">
        <GameCells ref={blocks.cells} points={points} blocksNotInitialized={blocksNotInitialized} />
        <GameDetails ref={blocks.details} />
        <GameTimeExtra ref={blocks.timeExtra} blocksNotInitialized={blocksNotInitialized}/>
        <GameCards ref={blocks.cards} points={points} onDrag={onDrag} onDragFinalize={onDragFinalize} onTap={handleCardTap} table={table} blocksNotInitialized={blocksNotInitialized} dragBeginCallback={dragBeginCallback} showFirstDealTip={showFirstDealTip} enableFirstDealPlacement={enableFirstDealPlacement} />
        <GamePlayers ref={blocks.players} points={points} onPress={onPlayerImagePress} blocksNotInitialized={blocksNotInitialized} play={play} />
        <GameTimings ref={blocks.timings} points={points} blocksNotInitialized={blocksNotInitialized}/>
        <GameWinners ref={blocks.winners} points={points} blocksNotInitialized={blocksNotInitialized} />
        <GameDealer ref={blocks.dealer} points={points} blocksNotInitialized={blocksNotInitialized}/>
        <GameMidHandRoyalties ref={blocks.midHandRoyalties} />
        <GameRankMessages ref={blocks.rankMessages} points={points} />
        <GameButton
          table={table}
          ref={blocks.button}
          onReady={handleReadyPress}
          onReturned={handleReturnedPress}
          onConfirm={handleConfirmPress}
        />
        <GameCardSelectButtons ref={blocks.cardSelectButtons} points={points} onPress={handleCardSelectButtonPress}/>
        <GameFooter ref={blocks.footer} onVariantPress={handleVariantPress} blocksNotInitialized={blocksNotInitialized}/>
        <GameCardsSwitch ref={blocks.cardsSwitch} onPress={handleCardsSwitchPress} table={table} />
        <GameFantasyBadges ref={blocks.fantasyBadges} points={points} />
        <GamePopupMessage ref={blocks.popupMessage} />
        <GameChatsBubble ref={blocks.chatBubble} points={points} blocksNotInitialized={blocksNotInitialized}/>
        <GameEmojis ref={blocks.emoji} points={points} blocksNotInitialized={blocksNotInitialized}/>
        {!enableCardTrackerClient && enableCardTracker ? <GameCardTracker ref={blocks.cardTracker} table={table}/> : null}
        {enableCardTrackerClient ? <GameCardTrackerClient ref={blocks.cardTrackerClient} /> : null}
        <BlockAllInClub ref={blocks.allInClub} table={table} />
      </Animated.View>
    )
  }, [points])

  return {
    ...blocks,
    showBlocks,
    hideBlocks,
    showHideBlocks,
    renderBlocks: () => cachedBlocks,
    handleConfirmPress
  }
}
