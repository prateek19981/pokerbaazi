import React, { forwardRef, Ref, useImperativeHandle, memo, useRef, useState, useEffect, useCallback } from 'react'

import { Animated, Easing } from 'react-native'
import get from 'lodash/get'

import Card from './components/card'
import { size, scaleRatio, distanceToTable, perspective, steps } from './card-reveal.styles'
import { usePositionStyles } from './use-position-styles'
import { useAnimatedValues } from './use-animated-values'

interface Card {
  card: string
}

interface Props {
  ref: Ref<{
    reveal: (cards: Card, isAnimated?: boolean) => void
    reset: (isAnimated?: boolean) => void
  }>
  onAnimationStart?: () => void
  onAnimationEnd?: () => void
}

export const CardReveal: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { onAnimationStart = () => {}, onAnimationEnd = () => {} } = props

  const [cardsTemplate] = useState(['flop', 'flop', 'flop', 'turn', 'river'])
  const [cards, setCards] = useState([])

  const animatedValue = useRef(new Animated.Value(steps.START)).current
  const animatedValues = useAnimatedValues(cardsTemplate, animatedValue)

  const self = useRef({
    prevCardsLength: 0,
    isAnimated: true,
    animation: null
  }).current

  const reset = (isAnimated = false) => {
    const cleanup = () => {
      animatedValue.setValue(0)
      self.prevCardsLength = 0
      setCards([])
    }

    if (isAnimated) {
      Animated.timing(animatedValue, {
        toValue: steps.RIVER,
        duration: 700,
        useNativeDriver: true,
      }).start(cleanup)
    } else {
      cleanup()
    }
  }

  const reveal = (newCards, isAnimated = true) => {
    self.prevCardsLength = cards.length
    self.isAnimated = isAnimated
    setCards(newCards)
  }

  const getAnimationStep = useCallback(([firstValue, secondValue]) => (
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: firstValue,
        duration: 500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: secondValue,
        duration: 750,
        useNativeDriver: true,
      })
    ])
  ), [])

  useEffect(() => {
    if (self.isAnimated) {
      if (self.animation) {
        self.animation.stop()
      }

      const animations = []

      if (cards.length && self.prevCardsLength === 0) {
        animations.push(getAnimationStep([
          steps.FLOP_POSITION,
          steps.FLOP,
        ]))
      }

      if (cards.length >= 4 && self.prevCardsLength < 4) {
        animations.push(getAnimationStep([
          steps.TURN_POSITION,
          steps.TURN,
        ]))
      }

      if (cards.length === 5) {
        animations.push(getAnimationStep([
          steps.RIVER_POSITION,
          steps.RIVER,
        ]))
      }

      if (animations.length) {
        !!onAnimationStart && onAnimationStart()

        Animated.sequence(animations).start(() => {
          !!onAnimationEnd && onAnimationEnd()
        })
      }
    } else {
      if (cards.length === 5) {
        animatedValue.setValue(steps.RIVER)
      } else if (cards.length === 4) {
        animatedValue.setValue(steps.TURN)
      } else if (cards.length <= 3) {
        animatedValue.setValue(steps.FLOP)
      }
    }

    self.animation = null
    self.isAnimated = true
  }, [cards])

  useImperativeHandle(ref, () => ({
    reveal,
    reset,
  }))

  const positionStyles = usePositionStyles(cardsTemplate, animatedValue)

  const renderCardTemplate = (template, index) => {
    const style = get(positionStyles, index)
    const animatedValue = get(animatedValues, index)
    const card = get(cards, index, {})

    return (
      <Card
        key={`index-${index}`}
        type={template}
        {...card}
        {...size}
        scaleRatio={scaleRatio}
        perspective={perspective}
        translateZValue={distanceToTable}
        animatedValue={animatedValue}
        style={style}
      />
    )
  }

  return cardsTemplate.map(renderCardTemplate)
}), () => true)
