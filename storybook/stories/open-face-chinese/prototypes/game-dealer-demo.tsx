import React, { useCallback, useRef } from 'react'
import { TestButton, TestContainer, UseCase, DeskWrapper } from '../../../views'
import { GameDealer, GameDealerPositionAnimationType } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/game-dealer/game-dealer'
import { TOGGLE } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/common/common'
import { useGamePoints } from '../../../../app/screens/poker-tables/poker-table-view-ofc/import/use-game-points'

export const GameDealerDemo: React.FunctionComponent = () => {

  const dealerRef = useRef(null)
  const points = useGamePoints(3)

  const handlePositionHideShow = useCallback(() => {
    dealerRef.current.setPosition({ x: Math.random() * 240 - 120, y: 0 }, true, GameDealerPositionAnimationType.HideRepositionShow)
  }, [])

  const handlePositionMovement = useCallback(() => {
    dealerRef.current.setPosition({ x: Math.random() * 240 - 120, y: 0 }, true, GameDealerPositionAnimationType.ContinuousMovement)
  }, [])

  const handleVisibility = useCallback(() => {
    dealerRef.current.setVisibility(TOGGLE)
  }, [])

  const handleReset = useCallback(() => {
    dealerRef.current.setPosition({ x: 0, y: 0 }, false)
    dealerRef.current.setVisibility(true, false)
  }, [])

  return (
    <UseCase text={'Dealer Icon'}>
      {/* eslint-disable-next-line react-native/no-inline-styles */}
      <DeskWrapper style={{ height: 70 }}>
        <GameDealer ref={dealerRef} points={points} blocksNotInitialized={true} />
      </DeskWrapper>
      <TestContainer>
        <TestButton onPress={handlePositionHideShow} title="Position Hide/Show" />
        <TestButton onPress={handlePositionMovement} title="Position Move" />
        <TestButton onPress={handleVisibility} title="Visibility" />
        <TestButton onPress={handleReset} title="Reset" />
      </TestContainer>
    </UseCase>
  )
}
