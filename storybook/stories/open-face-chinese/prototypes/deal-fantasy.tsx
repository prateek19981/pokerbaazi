/* eslint-disable react-hooks/rules-of-hooks */
import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { TestButton, TestContainer, UseCase, DeskWrapper } from '../../../views'
import Animated, { withTiming, useSharedValue, useAnimatedStyle, withDelay } from 'react-native-reanimated'

const NUMBER_OF_CARDS = 13
const COLLAGE_RADIUS = 100
const COLLAGE_ANGLE = 45
const CARD_DURATION = 450
const ANIMATE_ANGLE = false

const styles = {
  Card: {
    position: 'absolute',
    width: 50,
    height: 70,
    borderRadius: 10,
    backgroundColor: 'blue',
    alignSelf: 'center',
  },
  Deck: {
    height: 150
  }
}

export interface DealFantasyProps {
  numberOfCards?: number
}

export interface DealFantasyRef {
  animate?: () => void
  reset?: () => void
}

export const DealFantasyOne = forwardRef((props: DealFantasyProps, ref: ForwardedRef<DealFantasyRef>) => {
  const dealCardsMeta = []

  function getCardAngle(i) {
    return -COLLAGE_ANGLE / 2 + (COLLAGE_ANGLE * i) / (NUMBER_OF_CARDS - 1)
  }

  for (let i = 0; i < NUMBER_OF_CARDS; i++) {
    const cardOpacity = useSharedValue(0.0)
    const cardScale = useSharedValue(0.15)
    const cardAngle = useSharedValue(ANIMATE_ANGLE ? 0 : getCardAngle(i))
    const cardPositionX = useSharedValue(0)
    const cardPositionY = useSharedValue(50)

    const cardStyle = useAnimatedStyle(() => {
      return {
        transform: [
          { translateY: +styles.Card.height / 2 },
          { translateX: cardPositionX.value },
          { translateY: cardPositionY.value },
          { rotateZ: `${cardAngle.value}deg` },
          { translateY: -styles.Card.height / 2 },
          { scale: cardScale.value },
        ],
        opacity: cardOpacity.value,
        backgroundColor: i % 2 === 0 ? '#ff0000' : '#ff8000',
      }
    })

    dealCardsMeta.push({
      positionX: cardPositionX,
      positionY: cardPositionY,
      opacity: cardOpacity,
      scale: cardScale,
      angle: cardAngle,
      delay: i * 75,
      style: cardStyle,
    })
  }

  useImperativeHandle(ref, () => ({
    animate: () => {
      for (let i = 0; i < NUMBER_OF_CARDS; i++) {
        const card = dealCardsMeta[i]
        const cardAngle = getCardAngle(i)
        card.positionX.value = withDelay(
          card.delay,
          withTiming(-1 * COLLAGE_RADIUS * Math.cos((Math.PI * (90 + cardAngle)) / 180), { duration: CARD_DURATION }),
        )
        card.positionY.value = withDelay(
          card.delay,
          withTiming(-1 * COLLAGE_RADIUS * Math.sin((Math.PI * (90 + cardAngle)) / 180) + COLLAGE_RADIUS, { duration: CARD_DURATION }),
        )
        card.opacity.value = withDelay(card.delay, withTiming(1, { duration: CARD_DURATION }))
        card.scale.value = withDelay(card.delay, withTiming(1, { duration: CARD_DURATION }))
        if (ANIMATE_ANGLE) {
          card.angle.value = withDelay(card.delay, withTiming(cardAngle, { duration: CARD_DURATION }))
        }
      }
    },

    reset: () => {
      for (let i = 0; i < NUMBER_OF_CARDS; i++) {
        const card = dealCardsMeta[i]
        card.positionX.value = 0
        card.positionY.value = 50
        card.opacity.value = 0
        card.scale.value = 0.15
        card.angle.value = getCardAngle(i)
      }
    },
  }))

  return (
    <>
      {dealCardsMeta.map((card, i) => (
        <Animated.View style={[styles.Card, card.style]} key={`card-${i}`} />
      ))}
    </>
  )
})

export const DealFantasy: React.FunctionComponent = () => {
  const dealOneRef = useRef(null)
  const dealTwoRef = useRef(null)

  const handleDealCardsOne = useCallback(() => {
    dealOneRef.current.animate()
  }, [])

  const handleDealCardsTwo = useCallback(() => {
    dealTwoRef.current.animate()
  }, [])

  const handleReset = useCallback(() => {
    dealOneRef.current.reset()
    dealTwoRef.current.reset()
  }, [])

  return (
    <UseCase text={'Deal Cards'}>
      <DeskWrapper style={styles.Deck}>
        <DealFantasyOne ref={dealOneRef} />
      </DeskWrapper>
      <DeskWrapper style={styles.Deck}>
        <DealFantasyOne ref={dealTwoRef} />
      </DeskWrapper>
      <TestContainer>
        <TestButton onPress={handleDealCardsOne} title="Deal cards #1" />
        <TestButton onPress={handleDealCardsTwo} title="Deal cards #2" />
        <TestButton onPress={handleReset} title="Reset" />
      </TestContainer>
    </UseCase>
  )
}
