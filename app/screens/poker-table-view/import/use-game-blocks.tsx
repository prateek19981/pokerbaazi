import React, { MutableRefObject, useRef } from 'react'
import { PlayerPoints } from './points'

import {
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
} from '../blocks'

export interface PlayerBlocks {
  initialize: (numberOfSeats: number, numberOfCards: number, points: PlayerPoints) => void,
  renderGameBlocks?: () => JSX.Element,
  dealCards?: MutableRefObject<any>,
  dealer?: MutableRefObject<any>,
  moveChips?: MutableRefObject<any>,
  openCards?: MutableRefObject<any>,
  playerBadge?: MutableRefObject<any>,
  playerImage?: MutableRefObject<any>,
  timing?: MutableRefObject<any>,
  winner?: MutableRefObject<any>,
}

export const useGameBlocks = (ready, index) => {
  const refs = {
    dealCards: useRef(null),
    dealer: useRef(null),
    moveChips: useRef(null),
    openCards: useRef(null),
    playerBadge: useRef(null),
    playerImage: useRef(null),
    timing: useRef(null),
    winner: useRef(null),
  }

  const blocks = useRef<PlayerBlocks>({
    initialize: (numberOfSeats, numberOfCards, points: PlayerPoints) => {
      blocks.current.dealCards = refs.dealCards
      blocks.current.dealer = refs.dealer
      blocks.current.moveChips = refs.moveChips
      blocks.current.openCards = refs.openCards
      blocks.current.playerBadge = refs.playerBadge
      blocks.current.playerImage = refs.playerImage
      blocks.current.timing = refs.timing
      blocks.current.winner = refs.winner

      blocks.current.renderGameBlocks = () => {
        return (
          <>
            <BlockDealCards points={points}
              ref={refs.dealCards}
              numberOfSeats={numberOfSeats}
              numberOfCards={numberOfCards}/>
            <BlockDealer points={points} ref={refs.dealer}/>
            <BlockMoveChips points={points} ref={refs.moveChips}/>
            <BlockOpenCards points={points} ref={refs.openCards}/>
            <BlockPlayerBadge points={points} ref={refs.playerBadge}/>
            <BlockPlayerImage points={points} ref={refs.playerImage}/>
            <BlockTiming points={points} ref={refs.timing}/>
            <BlockWinner points={points} ref={refs.winner}/>
          </>
        )
      }
    },
  })
  return blocks.current
}
