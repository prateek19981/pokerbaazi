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

    if (seatIdPressed === table.seatId) {
      const seatInfo = Object.values(table.allSeatsInfo).find((user: any) => user.seatId === seatIdPressed)
      store.PokerModals.setShowOpponentModal({
        tableId: table.roomId + '',
        isOpponent: false,
        isVisible: true,
        playerInfo: seatInfo,
        seatId: seatIdPressed,
      })
    } else {
      const seatInfo = Object.values(table.allSeatsInfo).find((user: any) => user.seatId === seatIdPressed)
      if (!seatInfo) {
        if (!table.isSeated) {
          if (table.lobbyId === 1) {
            store.PokerModals.setShowBuyIn({
              tableId: table.roomId,
              isVisible: true,
              seatId: seatIdPressed,
            })
          }
        }
      } else {
        store.PokerModals.setShowOpponentModal({
          tableId: table.roomId,
          isOpponent: true,
          isVisible: true,
          playerInfo: seatInfo,
          seatId: seatIdPressed,
        })
      }
    }
  }, [table.allSeatsInfo])

  const cachedBlocks = useMemo(() => {
    // console.log('>>>>>>>>>>>>>cachedBlocks',
    //   table.connected, table.initialized, table.pointsReady, table.spawnBlocks,
    //   table.connected && table.initialized && table.pointsReady && table.spawnBlocks)
    return table.connected && table.initialized && table.pointsReady && table.spawnBlocks && (
      <>
        <BlockMoveChips ref={blocks.moveChips} points={points} />
        <BlockOpenCards ref={blocks.openCards} />
        <BlockWinner ref={blocks.winner} points={points} />
        <BlockPlayerImage ref={blocks.playerImage} points={points} onPress={onPlayerImagePress} />
        <BlockTiming ref={blocks.timing} points={points} />
        <BlockPlayerBadge ref={blocks.playerBadge} points={points} onPress={onPlayerImagePress} />
        <BlockDealCards ref={blocks.dealCards} points={points} />
        <BlockDealer ref={blocks.dealer} points={points} />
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
