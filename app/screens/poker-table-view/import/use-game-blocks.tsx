import React, { useCallback, useRef, useState, useEffect, useMemo } from 'react'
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

import { durationBlocks } from '../poker-table-view.config'

export const useGameBlocks = (table, points) => {

  const store = useStores()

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
      if (!table.isSeated) {
        if (table.lobbyId === 1) {
          store.PokerTables.setShowBuyIn({ isVisible: true, seatId: seatIdPressed })
        }
      }
    } else {
      store.PokerTables.setShowOpponentModal({ isVisible: true, seatId: seatIdPressed })
    }
  }, [table.allSeatsInfo])

  const cachedBlocks = useMemo(() => {
 
    return table.connected && table.initialized && table.pointsReady && table.spawnBlocks && (
      <>
        <BlockMoveChips ref={blocks.moveChips} points={points} duration={durationBlocks.MoveChips}/>
        <BlockOpenCards ref={blocks.openCards} duration={durationBlocks.OpenCards} />
        <BlockWinner ref={blocks.winner} points={points} duration={durationBlocks.Winner}/>
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress} duration={durationBlocks.PlayerImage}/>
        <BlockTiming ref={blocks.timing} points={points} duration={durationBlocks.Timing} />
        <BlockPlayerBadge ref={blocks.playerBadge} points={points} onPress={onPlayerImagePress} duration={durationBlocks.PlayerBadge}/>
        <BlockDealCards ref={blocks.dealCards} points={points} duration={durationBlocks.DealCards} />
        <BlockDealer ref={blocks.dealer} points={points} duration={durationBlocks.Dealer} />
        <BlockChatBubble ref={blocks.chatBubble} points={points} />
        <BlockEmoji ref={blocks.emoji} points={points} />
      </>
    )
  }, [table.isTableReady, table.pointsReady, table.spawnBlocks])

  return {
    ...blocks,
    renderBlocks: () => cachedBlocks
  }

}
