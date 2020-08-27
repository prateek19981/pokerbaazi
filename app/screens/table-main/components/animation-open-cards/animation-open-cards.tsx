import React, { forwardRef, Ref, useImperativeHandle, memo, useRef, useState, useEffect, useCallback } from 'react'

import { Animated, Easing } from 'react-native'
import get from 'lodash/get'
import isNumber from 'lodash/isNumber'

import Card from './components/card'
import { size, scaleRatio, distanceToTable, perspective, steps, styles } from './animation-open-cards.styles'
import { usePositionStyles } from './use-position-styles'
import { useAnimatedValues } from './use-animated-values'

interface Card {
  card: string
}

interface OpenCardsRef{
  openCards: (time: number, cards: Card[]) => void
  highlightCards: (time: number, cards: Card[]) => void
  reset: (time?: number) => void
}

interface Props {
  ref: Ref<OpenCardsRef>
  onAnimationStart?: () => void
  onAnimationEnd?: () => void
}

const getValue = (cardsLength) => {
  let value = 0

  if (cardsLength) {
    value = steps.FLOP
  }

  if (cardsLength >= 4) {
    value = steps.TURN
  }

  if (cardsLength === 5) {
    value = steps.RIVER
  }

  return value
}

export const AnimationOpenCards: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref: Ref<OpenCardsRef>) => {
  const { onAnimationStart = () => {}, onAnimationEnd = () => {} } = props

  const [cardsTemplate] = useState(['flop', 'flop', 'flop', 'turn', 'river'])
  const [cards, setCards] = useState([])
  const [highlighted, setHighlighted] = useState([])

  const animatedOpacity = useRef(new Animated.Value(0)).current

  const animatedValue = useRef(new Animated.Value(steps.START)).current
  const animatedValues = useAnimatedValues(cardsTemplate, animatedValue)

  const self = useRef({
    prevCardsLength: 0,
    time: 0,
    timeHighlighted: 0,
    animation: null,
    animationHighlighted: null
  }).current

  const reset = (time = 0) => {
    const cleanup = () => {
      animatedValue.setValue(steps.START)
      animatedOpacity.setValue(0)

      self.prevCardsLength = 0
      setCards([])
      setHighlighted([])
    }

    if (time !== 0) {
      Animated.timing(animatedValue, {
        toValue: steps.RIVER,
        duration: 700 - time,
        useNativeDriver: true,
      }).start(cleanup)
    } else {
      cleanup()
    }
  }

  const openCards = (time, newCards) => {
    self.prevCardsLength = cards.length
    self.time = time
    setCards(newCards)
  }

  const highlightCards = (time, cards) => {
    const indexes = []

    cards.forEach(el => {
      const index = cards.findIndex((item) => item.card === el.card)
      if (index !== -1) {
        indexes.push(index)
      }
    })

    self.timeHighlighted = time
    setHighlighted(indexes)
  }

  useEffect(() => {
    if (isNumber(self.time)) {
      const fromValue = getValue(self.prevCardsLength) + self.time
      const toValue = getValue(cards.length)

      if (self.animation) {
        self.animation.stop()
        self.animation = null
      } else if (self.time) {
        animatedValue.setValue(fromValue)
      }

      !!onAnimationStart && onAnimationStart()

      self.animation = Animated.timing(animatedValue, {
        toValue: toValue,
        duration: toValue - fromValue,
        useNativeDriver: true,
        easing: Easing.linear
      }).start(() => {
        self.animation = null
        !!onAnimationEnd && onAnimationEnd()
      })
    } else {
      if (cards.length === 5) {
        animatedValue.setValue(steps.RIVER)
      } else if (cards.length === 4) {
        animatedValue.setValue(steps.TURN)
      } else if (cards.length && cards.length <= 3) {
        animatedValue.setValue(steps.FLOP)
      }
    }
    self.time = 0
  }, [cards])

  useEffect(() => {
    const duration = 100

    if (isNumber(self.timeHighlighted) && self.timeHighlighted < duration) {
      self.animationHighlighted = Animated.timing(animatedOpacity, {
        toValue: 1,
        duration: duration - self.timeHighlighted,
        useNativeDriver: true,
        easing: Easing.linear
      }).start(() => {
        self.animationHighlighted = null
      })
    } else {
      animatedOpacity.setValue(1)
    }

    self.timeHighlighted = 0
  }, [highlighted])

  useImperativeHandle(ref, () => ({
    openCards,
    highlightCards,
    reset,
  }))

  const positionStyles = usePositionStyles(cardsTemplate, animatedValue)

  const renderCardTemplate = (template, index) => {
    const style = get(positionStyles, index)
    const animatedValue = get(animatedValues, index)
    const card = get(cards, index, {})

    return (
      <Card
        key={`card-${index}`}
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

  const renderHighlightedItem = useCallback((index) => {
    const positionStyle = get(positionStyles, index)

    return (
      <Animated.View
        key={`highlight-${index}`}
        style={[positionStyle, styles.Highlight, { opacity: animatedOpacity }]}
      />
    )
  }, [])

  return (
    <>
      {highlighted.map(renderHighlightedItem)}
      {cardsTemplate.map(renderCardTemplate)}
    </>
  )
}), () => true)
