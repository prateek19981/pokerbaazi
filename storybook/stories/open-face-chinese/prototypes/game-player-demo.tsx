import React, { useCallback, useEffect, useRef } from 'react'
import { DeskWrapper, TestButton, TestContainer, UseCase } from '../../../views'
import { GamePlayer, GamePlayerRef } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/game-players/game-players'
import { GameWinner, GameWinnerRef } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/game-winner/game-winner'
import { TOGGLE } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/common/common'
import { GameTimingsComponent, GameTimingsComponentRef } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks'
import { useGamePoints } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-points'
import { RANDOM } from '@baazi-games/rn-utils-reanimated'

export const GamePlayerDemo: React.FunctionComponent = () => {
  const points = useGamePoints(3)
  const playerRef = useRef<GamePlayerRef>(null)
  const winnerRef = useRef<GameWinnerRef>(null)
  const timingRef = useRef<GameTimingsComponentRef>(null)

  useEffect(() => {
    handlePositionHideShow()
    handleChangeBadge()
  }, [])

  const handleToggleTiming = useCallback(() => {
    timingRef.current.show(8000, () => {})
  }, [])

  const handleToggleWinning = useCallback(() => {
    winnerRef.current.show(true, '1024L', false)
  }, [])

  const handleChangeAvatar = useCallback(() => {
    playerRef.current.setAvatar(RANDOM)
  }, [])

  const handleChangeBadge = useCallback(() => {
    playerRef.current.setUsername(`User-${Math.round(Math.random() * 25)}`)
    playerRef.current.setBalance(`${Math.round(Math.random() * 1000)}L`)
  }, [])

  const handlePositionHideShow = useCallback(() => {
    playerRef.current.setPosition({ x: Math.random() * 240 - 120, y: 0 }, { x: Math.random() * 240 - 120, y: 0 })
  }, [])

  const handlePositionMovement = useCallback(() => {
    playerRef.current.setPosition({ x: Math.random() * 240 - 120, y: 0 }, { x: Math.random() * 240 - 120, y: 0 })
  }, [])

  const handleVisibility = useCallback(() => {
    playerRef.current.setVisibility(TOGGLE)
  }, [])

  const handleReset = useCallback(() => {
    playerRef.current.setPosition({ x: 0, y: 0 }, {})
    playerRef.current.setVisibility(true)
  }, [])
  const height = 200

  return (
    <UseCase text={'Player'}>
      <DeskWrapper style={{ height }}>
        <GamePlayer
          position={points.players[0][0]}
          initialCellBadgePoint={points.cellBadgeStatus[0][0]}
          key={0}
          seatIndex={0}
          onPress={() => null}
          ref={playerRef}
          blocksNotInitialized={true}
        />
        <GameWinner position={points.players[0][0]} key={0} ref={winnerRef} blocksNotInitialized={true} />
        <GameTimingsComponent key={`timing-${0}`} ref={timingRef} position={points.players[0][0]} blocksNotInitialized={true} />
      </DeskWrapper>
      <TestContainer>
        <TestButton onPress={handleToggleWinning} title="Toggle winning" />
        <TestButton onPress={handleToggleTiming} title="Toggle ticking" />
      </TestContainer>
      <TestContainer>
        <TestButton onPress={handleChangeAvatar} title="Change Avatar" />
        <TestButton onPress={handleChangeBadge} title="Change Badge" />
        <TestButton onPress={handlePositionHideShow} title="Position Hide/Show" />
        <TestButton onPress={handlePositionMovement} title="Position Move" />
        <TestButton onPress={handleVisibility} title="Visibility" />
        <TestButton onPress={handleReset} title="Reset" />
      </TestContainer>
    </UseCase>
  )
}
