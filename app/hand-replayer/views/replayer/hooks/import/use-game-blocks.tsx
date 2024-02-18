import React, { useMemo, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'

import {
  BlockBankChips,
  BlockDealCards,
  BlockDealers,
  BlockDetails,
  BlockOpenCards,
  BlockPlayers,
  BlockRit,
  BlockStatuses,
  BlockUserChips,
  BlockWinners,
  BlockSplashThePot
} from '../blocks'

import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../poker-table-view.config'
import { PlayerPoints } from './use-game-points'

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Seat: {
    zIndex: Z_INDEX_BLOCKS.PLAYER
  }
})

export const useGameBlocks = (points: PlayerPoints, numberOfCards: number, tableInitialised: boolean) => {
  const blocksRef = useRef<any>(null)

  const blocks = {
    dealCards: useRef(null),
    bankChips: useRef(null),
    userChips: useRef(null),
    openCards: useRef(null),
    player: useRef(null),
    winner: useRef(null),
    dealer: useRef(null),
    details: useRef(null),
    rit: useRef(null),
    status: useRef(null),
    splashThePot: useRef(null)
  }

  const { numberOfSeats, bank, seats, dealers, chips, winners, status } = points

  const cachedBlocks = useMemo(() => {
    return (
      <View ref={blocksRef} style={styles.Container}>
        <BlockDetails ref={blocks.details} />
        <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} />
        <BlockOpenCards ref={blocks.openCards} numberOfCards={numberOfCards} duration={DURATION_BLOCKS} />
        <View style={[styles.Container, styles.Seat]}>
          <BlockDealers ref={blocks.dealer} dealers={dealers} duration={DURATION_BLOCKS} />
          <BlockDealCards
            ref={blocks.dealCards}
            numberOfCards={numberOfCards}
            seats={seats}
            numberOfSeats={numberOfSeats}
            duration={DURATION_BLOCKS}
            enableCardFan={true}
          />
          <BlockUserChips ref={blocks.userChips} chips={chips} duration={DURATION_BLOCKS} />
          <BlockPlayers ref={blocks.player} seats={seats} duration={DURATION_BLOCKS} />
          <BlockWinners ref={blocks.winner} winners={winners} duration={DURATION_BLOCKS} />
          <BlockBankChips ref={blocks.bankChips} bank={bank} chips={chips} seats={seats} duration={DURATION_BLOCKS} />
        </View>
        <BlockSplashThePot ref={blocks.splashThePot} points={points} />
        <BlockStatuses ref={blocks.status} status={status} duration={DURATION_BLOCKS} />
      </View>
    )
  }, [chips, dealers, numberOfCards, numberOfSeats, bank, seats, status, winners, points])

  return {
    ...blocks,
    renderBlocks: () => (tableInitialised ? cachedBlocks : null)
  }
}
