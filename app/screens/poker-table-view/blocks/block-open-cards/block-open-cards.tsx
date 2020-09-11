import React, {
  forwardRef,
  memo,
  Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'

import { Animated, Easing } from 'react-native'

import Card from './components/card'
import { distanceToTable, perspective, scaleRatio, size, steps, stepsReset, styles } from './block-open-cards.styles'
import { Device, translateZ, AudioPlayer } from '@utils'

const HIGHLIGHT_DURATION = 100

const center = {
  y: Device.tableHeight / 2 - size.height / 2,
  x: Device.tableWidth / 2
}

const _pointInitial = {
  y: center.y + 130,
  x: center.x,
}

const _pointOpened = {
  y: center.y + 20,
  x: center.x,
}

const {
  multiply
} = Animated

const isNumber = num => typeof num === 'number'

interface OpenCardsRef{
  openCards: (time: number, cards: string[]) => void
  highlightCards: (time: number, cards: string[]) => void
  reset: (time?: number) => void
}

interface Point{
  x: number
  y: number
}
interface Props {
  ref: Ref<OpenCardsRef>
  onAnimationStart?: () => void
  onAnimationEnd?: () => void
  pointInitial?: Point
  pointOpened?: Point
  marginX?: number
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

export const BlockOpenCards: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref: Ref<OpenCardsRef>) => {
  const {
    onAnimationStart,
    onAnimationEnd,
    pointInitial = _pointInitial,
    pointOpened = _pointOpened,
    marginX = 3,
  } = props

  const [cardsTemplate] = useState(['flop', 'flop', 'flop', 'turn', 'river'])
  const [cards, setCards] = useState([])
  const [highlighted, setHighlighted] = useState([])

  const animatedHighlight = useRef(new Animated.Value(0)).current
  const animatedValue = useRef(new Animated.Value(steps.START)).current
  const animatedValueReset = useRef(new Animated.Value(stepsReset.START)).current

  const { x, y } = useMemo(() => ({
    x: {
      initial: pointOpened.x - size.width / 2,
      firstCard: pointOpened.x - (size.width * 2.5 + marginX * 2),
    },
    y: {
      initial: pointInitial.y - size.height / 2,
      opened: pointOpened.y - size.height / 2,
    },
  }), [pointOpened.x, pointInitial.y, pointOpened.y, marginX])

  const animatedValues = useMemo(() => cardsTemplate.map((el, index) => {
    switch (index) {
      case 4:
        return animatedValue.interpolate({
          inputRange: [steps.RIVER_POSITION, steps.RIVER],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
      case 3:
        return animatedValue.interpolate({
          inputRange: [steps.TURN_POSITION, steps.TURN],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
      default:
        return undefined
    }
  }), [animatedValue, cardsTemplate])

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
      animatedValueReset.setValue(stepsReset.START)

      self.prevCardsLength = 0
      setCards([])
      setHighlighted([])
    }

    if (time < stepsReset.END) {

      if (time) {
        animatedValueReset.setValue(time)
      }

      Animated.timing(animatedValueReset, {
        toValue: stepsReset.END,
        duration: stepsReset.END - time,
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

  const highlightCards = (time, bestHandCards) => {
    const indexes = []

    bestHandCards.forEach(bestHandCard => {
      const index = cards.findIndex((card) => card === bestHandCard)
      if (index !== -1) {
        indexes.push(index)
      }
    })

    self.timeHighlighted = time
    setHighlighted(indexes)
  }

  const playSound = (cardsLength) => {
    if (cards.length === 5) {
      AudioPlayer.playSound('river').catch()
    } else if (cards.length === 4) {
      AudioPlayer.playSound('turn').catch()
    } else if (cards.length && cards.length <= 3) {
      AudioPlayer.playSound('flop').catch()
    }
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
        playSound(cards.length)
        self.animation = null
        !!onAnimationEnd && onAnimationEnd()
      })
    } else {
      if (cards.length === 5) {
        // AudioPlayer.playSound('river').catch()
        animatedValue.setValue(steps.RIVER)
      } else if (cards.length === 4) {
        // AudioPlayer.playSound('turn').catch()
        animatedValue.setValue(steps.TURN)
      } else if (cards.length && cards.length <= 3) {
        // AudioPlayer.playSound('flop').catch()
        console.warn('flop')
        animatedValue.setValue(steps.FLOP)
      }
    }
    self.time = 0
  }, [animatedValue, cards, onAnimationEnd, onAnimationStart, self])

  useEffect(() => {
    if (highlighted.length) {
      if (isNumber(self.timeHighlighted) && self.timeHighlighted < HIGHLIGHT_DURATION) {
        self.animationHighlighted = Animated.timing(animatedHighlight, {
          toValue: 1,
          duration: HIGHLIGHT_DURATION - self.timeHighlighted,
          useNativeDriver: true,
          easing: Easing.linear
        }).start(() => {
          self.animationHighlighted = null
        })
      } else {
        animatedHighlight.setValue(1)
      }
      self.timeHighlighted = 0
    }
  }, [animatedHighlight, highlighted, self])

  useImperativeHandle(ref, () => ({
    openCards,
    highlightCards,
    reset,
  }))

  const positionStyles = useMemo(() => {
    const getAnimatedValue = index => {
      switch (index) {
        case 4:
          return animatedValue.interpolate({
            inputRange: [steps.TURN, steps.RIVER_POSITION, steps.RIVER, steps.END],
            outputRange: [0, 1, 1, 2],
            extrapolate: 'clamp',
          })
        case 3:
          return animatedValue.interpolate({
            inputRange: [steps.FLOP, steps.TURN_POSITION, steps.RIVER, steps.END],
            outputRange: [0, 1, 1, 2],
            extrapolate: 'clamp',
          })
        default:
          return animatedValue.interpolate({
            inputRange: [steps.START, steps.FLOP, steps.RIVER, steps.END],
            outputRange: [0, 2, 2, 3],
            extrapolate: 'clamp',
          })
      }
    }

    const getOpacity = index => {
      const animatedValue = getAnimatedValue(index)

      switch (index) {
        case 4:
        case 3:
          return animatedValue.interpolate({
            inputRange: [0, 0.4, 1, 2],
            outputRange: [0, 1, 1, 0],
            extrapolate: 'clamp'
          })
        case 1:
        case 0:
          return animatedValue.interpolate({
            inputRange: [0, 0.99, 1, 2, 3],
            outputRange: [0, 0, 1, 1, 0],
            extrapolate: 'clamp'
          })
        default:
          return animatedValue.interpolate({
            inputRange: [0, 0.4, 2, 3],
            outputRange: [0, 1, 1, 0],
            extrapolate: 'clamp'
          })
      }
    }

    const getScale = index => {
      const animatedValue = getAnimatedValue(index)
      let inputRange = []

      switch (index) {
        case 4:
          inputRange = [0, 0.75, 1]
          break
        case 3:
          inputRange = [0, 0.75, 1]
          break
        case 2:
          inputRange = [0, 1.65, 2]
          break
        case 1:
          inputRange = [0, 1.325, 1.65]
          break
        default:
          inputRange = [0, 1, 1.325]
          break
      }

      return translateZ(
        perspective,
        multiply(
          distanceToTable,
          animatedValue.interpolate({
            inputRange,
            outputRange: [1, 1, 0],
            extrapolate: 'clamp',
          }),
        ),
      )
    }

    const getTranslateX = index => {
      const animatedValue = getAnimatedValue(index)

      switch (index) {
        case 4:
        case 3:
          return animatedValue.interpolate({
            inputRange: [0, 0.65],
            outputRange: [x.initial, x.firstCard + (size.width + marginX) * index],
            extrapolate: 'clamp',
          })
        case 2:
          return animatedValue.interpolate({
            inputRange: [0, 0.65, 1, 1.325, 1.65],
            outputRange: [
              x.initial,
              x.firstCard,
              x.firstCard,
              x.firstCard + (size.width + marginX),
              x.firstCard + (size.width + marginX) * index,
            ],
            extrapolate: 'clamp',
          })
        case 1:
          return animatedValue.interpolate({
            inputRange: [0, 0.65, 1, 1.325],
            outputRange: [
              x.initial,
              x.firstCard,
              x.firstCard,
              x.firstCard + (size.width + marginX) * index,
            ],
            extrapolate: 'clamp',
          })
        default:
          return animatedValue.interpolate({
            inputRange: [0, 0.65],
            outputRange: [x.initial, x.firstCard],
            extrapolate: 'clamp',
          })
      }
    }

    const getTranslateY = index => {
      const animatedValue = getAnimatedValue(index)

      switch (index) {
        case 4:
        case 3:
          return animatedValue.interpolate({
            inputRange: [0, 0.65],
            outputRange: [y.initial, y.opened],
            extrapolate: 'clamp',
          })
        default:
          return animatedValue.interpolate({
            inputRange: [0, 0.65],
            outputRange: [y.initial, y.opened],
            extrapolate: 'clamp',
          })
      }
    }

    const reset = animatedValueReset.interpolate({
      inputRange: [stepsReset.START, stepsReset.END],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    })

    const resetX = animatedValueReset.interpolate({
      inputRange: [stepsReset.START, stepsReset.END],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    return cardsTemplate.map((el, index) => ({
      opacity: multiply(getOpacity(index), reset),
      transform: [
        { translateX: multiply(resetX, x.initial) },
        { translateX: multiply(getTranslateX(index), reset) },
        { translateY: getTranslateY(index) },
        { scale: multiply(getScale(index), reset) },
      ],
    }))
  }, [animatedValueReset, cardsTemplate, animatedValue, marginX, x.firstCard, x.initial, y.initial, y.opened])

  const renderCardTemplate = (template, index) => {
    const style = positionStyles[index]
    const animatedValue = animatedValues[index]
    const card = cards[index] || ''

    return (
      <Card
        key={`card-${index}`}
        type={template}
        card={card}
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
    const positionStyle = positionStyles[index]

    return (
      <Animated.View
        key={`highlight-${index}`}
        style={[
          positionStyle,
          styles.Highlight,
          {
            opacity: multiply(animatedHighlight, animatedValueReset.interpolate({
              inputRange: [stepsReset.START, stepsReset.END / 4],
              outputRange: [1, 0]
            }))
          }
        ]}
      />
    )
  }, [animatedHighlight, animatedValueReset, positionStyles])

  return (
    <>
      {highlighted.map(renderHighlightedItem)}
      {cardsTemplate.map(renderCardTemplate)}
    </>
  )
}), () => true)
