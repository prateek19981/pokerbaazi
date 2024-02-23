import React, { useCallback, useRef } from 'react'
import { TestButton, TestContainer, UseCase, DeskWrapper } from '../../../views'
import { GameCard, GameCardRef, GameCardVisibilityAnimationType, GameCardSize } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/game-cards/game-cards'
import { TOGGLE, RANDOM } from '../../../../app/screens/poker-tables/poker-table-view-ofc/blocks/common/common'

export const GameCardDemo: React.FunctionComponent = () => {

  const cardRef = useRef<GameCardRef>()

  const handleChangeCard = useCallback(() => {
    cardRef.current.setCard(RANDOM)
  }, [])

  const handleChangeDeck = useCallback(() => {
    cardRef.current.setDeck(RANDOM)
  }, [])

  const handlePosition = useCallback(() => {
    cardRef.current.setPosition({ x: Math.random() * 240 - 120, y: 0 }, true)
  }, [])

  const handleVisibility = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true)
  }, [])

  const handleVisibilityTop = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.Top)
  }, [])

  const handleVisibilityRight = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.Right)
  }, [])

  const handleVisibilityBottom = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.Bottom)
  }, [])

  const handleVisibilityLeft = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.Left)
  }, [])

  const handleReversedTop = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.TopReversed)
  }, [])

  const handleReversedRight = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.RightReversed)
  }, [])

  const handleReversedBottom = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.BottomReversed)
  }, [])

  const handleReversedLeft = useCallback(() => {
    cardRef.current.setVisibility(TOGGLE, true, 0, GameCardVisibilityAnimationType.LeftReversed)
  }, [])

  const handleAngle = useCallback(() => {
    cardRef.current.setAngle(-35 + 70 * Math.random())
  }, [])

  const handleScale = useCallback(() => {
    cardRef.current.setScale(0.15 + 0.85 * Math.random())
  }, [])

  const handleFlip = useCallback(() => {
    cardRef.current.setFlip(TOGGLE)
  }, [])

  const handleBezel = useCallback(() => {
    cardRef.current.setBezel(TOGGLE)
  }, [])

  const handleShade = useCallback(() => {
    cardRef.current.setShade(TOGGLE)
  }, [])

  const handleReset = useCallback(() => {
    cardRef.current.setCard('2C')
    cardRef.current.setDeck('classic')
    cardRef.current.setPosition({ x: 0, y: 0 }, false)
    cardRef.current.setVisibility(true, false)
    cardRef.current.setAngle(0, false)
    cardRef.current.setScale(1, false)
    cardRef.current.setFlip(false, false)
    cardRef.current.setBezel(false, false)
    cardRef.current.setShade(false, false)
  }, [])
  const height = 150
  return (
    <UseCase text={'Card Demo'}>
      <DeskWrapper style={{ height }}>
        <GameCard ref={cardRef} id="2C" card="2C" size={GameCardSize.Larger} deck="classic" blocksNotInitialized={true}/>
      </DeskWrapper>
      <TestContainer>
        <TestButton onPress={handleChangeCard} title="Change Card" />
        <TestButton onPress={handleChangeDeck} title="Change Deck" />
        <TestButton onPress={handlePosition} title="Position" />
        <TestButton onPress={handleVisibility} title="Visibility" />
        <TestButton onPress={handleAngle} title="Angle" />
        <TestButton onPress={handleScale} title="Scale" />
        <TestButton onPress={handleFlip} title="Flip" />
        <TestButton onPress={handleBezel} title="Bezel" />
        <TestButton onPress={handleShade} title="Shade" />
        <TestButton onPress={handleReset} title="Reset" />
      </TestContainer>
      <TestContainer>
        <TestButton onPress={handleVisibilityTop} title="Visibility Top" />
        <TestButton onPress={handleVisibilityRight} title="Visibility Right" />
        <TestButton onPress={handleVisibilityBottom} title="Visibility Bottom" />
        <TestButton onPress={handleVisibilityLeft} title="Visibility Left" />
        <TestButton onPress={handleReversedTop} title="Reversed Top" />
        <TestButton onPress={handleReversedRight} title="Reversed Right" />
        <TestButton onPress={handleReversedBottom} title="Reversed Bottom" />
        <TestButton onPress={handleReversedLeft} title="Reversed Left" />
      </TestContainer>
    </UseCase>
  )

}
