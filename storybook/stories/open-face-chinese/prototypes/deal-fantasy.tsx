import { colors } from '@theme'
import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import { TestButton, TestContainer, UseCase, DeskWrapper } from '../../../views'
import Animated, { withTiming, useSharedValue, useAnimatedStyle, withDelay, SharedValue } from 'react-native-reanimated'

const NUMBER_OF_CARDS = 13
const COLLAGE_RADIUS = 100
const COLLAGE_ANGLE = 45
const CARD_DURATION = 450
const ANIMATE_ANGLE = false

const CARD_HEIGHT = 70
const CARD_WIDTH = 50

const styles = StyleSheet.create({
  Card: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 10,
    backgroundColor: colors.palette.blue,
    alignSelf: 'center'
  } as ViewStyle,

  Deck: {
    height: 150
  } as ViewStyle

})

export interface DealFantasyProps {
  numberOfCards?: number
}

export interface DealFantasyRef {
  animate: () => void
  reset: () => void
}

type CardType = {
  positionX: SharedValue<number>
  positionY: SharedValue<number>
  opacity: SharedValue<number>
  scale: SharedValue<number>
  angle: SharedValue<number>
  delay: number
  style: ViewStyle
}

export const DealFantasyOne = forwardRef((_: DealFantasyProps, ref: ForwardedRef<DealFantasyRef>) => {
  const dealCardsMeta: CardType[] = []

  const getCardAngle = (i: number): number => -COLLAGE_ANGLE / 2 + (COLLAGE_ANGLE * i) / (NUMBER_OF_CARDS - 1)

  for (let i = 0; i < NUMBER_OF_CARDS; i++) {
    const cardOpacity = useSharedValue(0.0, true)
    const cardScale = useSharedValue(0.15, true)
    const cardAngle = useSharedValue(ANIMATE_ANGLE ? 0 : getCardAngle(i), true)
    const cardPositionX = useSharedValue(0, true)
    const cardPositionY = useSharedValue(50, true)

    const cardStyle = useAnimatedStyle(() => ({
      transform: [
        { translateY: +CARD_HEIGHT / 2 },
        { translateX: cardPositionX.value },
        { translateY: cardPositionY.value },
        { rotateZ: `${cardAngle.value}deg` },
        { translateY: -CARD_HEIGHT / 2 },
        { scale: cardScale.value }
      ],
      opacity: cardOpacity.value,
      backgroundColor: i % 2 === 0 ? '#ff0000' : '#ff8000'
    }))

    dealCardsMeta.push({
      positionX: cardPositionX,
      positionY: cardPositionY,
      opacity: cardOpacity,
      scale: cardScale,
      angle: cardAngle,
      delay: i * 75,
      style: cardStyle
    })
  }

  useImperativeHandle(ref, () => ({
    animate: (): void => {
      for (let i = 0; i < NUMBER_OF_CARDS; i++) {
        const card = dealCardsMeta[i]
        const cardAngle = getCardAngle(i)
        card.positionX.value = withDelay(
          card.delay,
          withTiming(-1 * COLLAGE_RADIUS * Math.cos((Math.PI * (90 + cardAngle)) / 180), { duration: CARD_DURATION })
        )
        card.positionY.value = withDelay(
          card.delay,
          withTiming(-1 * COLLAGE_RADIUS * Math.sin((Math.PI * (90 + cardAngle)) / 180) + COLLAGE_RADIUS, { duration: CARD_DURATION })
        )
        card.opacity.value = withDelay(card.delay, withTiming(1, { duration: CARD_DURATION }))
        card.scale.value = withDelay(card.delay, withTiming(1, { duration: CARD_DURATION }))
        if (ANIMATE_ANGLE) {
          card.angle.value = withDelay(card.delay, withTiming(cardAngle, { duration: CARD_DURATION }))
        }
      }
    },

    reset: (): void => {
      for (let i = 0; i < NUMBER_OF_CARDS; i++) {
        const card = dealCardsMeta[i]
        card.positionX.value = 0
        card.positionY.value = 50
        card.opacity.value = 0
        card.scale.value = 0.15
        card.angle.value = getCardAngle(i)
      }
    }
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
  const dealOneRef = useRef<DealFantasyRef>(null)
  const dealTwoRef = useRef<DealFantasyRef>(null)

  const handleDealCardsOne = useCallback(() => {
    dealOneRef.current?.animate()
  }, [])

  const handleDealCardsTwo = useCallback(() => {
    dealTwoRef.current?.animate()
  }, [])

  const handleReset = useCallback(() => {
    dealOneRef.current?.reset()
    dealTwoRef.current?.reset()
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
