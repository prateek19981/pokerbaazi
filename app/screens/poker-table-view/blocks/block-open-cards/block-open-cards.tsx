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
import { colors } from '@theme'
import { Animated, InteractionManager, Easing } from 'react-native'

import Card from './components/card'
import { distanceToTable, perspective, scaleRatio, size, steps, stepsReset, styles } from './block-open-cards.styles'
import { Device, translateZ, useRequestAnimationFrames, useAnimatedValue, isNumber } from '@utils'
import { OpenCardsRef, OpenCardsProps } from './block-open-cards.props'

const HIGHLIGHT_DURATION = 100
const HIGHLIGHT_INDICES = [0, 1, 2, 3, 4]

const center = {
  y: Device.tableHeight / 2 - size.height / 2,
  x: Device.tableWidth / 2
}

const _pointInitial = {
  y: center.y + 120,
  x: center.x,
}

const _pointOpened = {
  y: center.y - 14,
  x: center.x,
}

const {
  multiply
} = Animated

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

const shadow = animatedValue => ({
  shadowColor: colors.palette.shadowColor,
  shadowOpacity: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.34, 0.58],
  }),
  shadowRadius: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [6.27, 16.00],
  }),
  shadowOffset: {
    width: 0,
    height: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [5, 12],
    }),
  },

  elevation: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 24],
  }),
})

export const BlockOpenCards: React.FunctionComponent<OpenCardsProps> = memo(forwardRef((props: OpenCardsProps, ref: Ref<OpenCardsRef>) => {
  const {
    onAnimationStart,
    onAnimationEnd,
    onHighlightAnimationStart,
    onHighlightAnimationEnd,
    pointInitial = _pointInitial,
    pointOpened = _pointOpened,
    marginX = 3,
  } = props

  const [cardsTemplate] = useState(['flop', 'flop', 'flop', 'turn', 'river'])
  const [cards, setCards] = useState([])
  // const [highlighted, setHighlighted] = useState([])

  const animatedHighlightMain = useAnimatedValue(0)
  const animatedHighlightCard = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ]
  const animatedValue = useAnimatedValue(steps.START)
  const animatedValueReset = useAnimatedValue(stepsReset.START)
  const animationRequests = useRequestAnimationFrames()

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

  const cleanup = () => {
    animatedValue.setValue(steps.START)
    animatedValueReset.setValue(stepsReset.START)
    InteractionManager.runAfterInteractions(() => {
      setCards([])
      animatedHighlightMain.setValue(0)
      // setHighlighted([])
    })
  }

  // const playSound = useCallback((count) => {
  //   if (count === 5) {
  //     AudioPlayer.playSound('river').catch()
  //   } else if (count === 4) {
  //     AudioPlayer.playSound('turn').catch()
  //   } else if (count && count <= 3) {
  //     AudioPlayer.playSound('flop').catch()
  //   }
  // }, [])

  const reset = (time = 0) => {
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

  const open = (time, newCards) => {
    const fromValue = getValue(cards.length) + time
    InteractionManager.runAfterInteractions(() => {
      setCards(newCards)
    })
    animationRequests.create('openCards', () => {
      const toValue = getValue(newCards.length)
      const duration = toValue - fromValue
      if (steps.END > duration) {
        !!onAnimationStart && onAnimationStart()
        if (time > 0) {
          animatedValue.setValue(fromValue)
        }
        Animated.timing(animatedValue, {
          toValue,
          duration,
          easing: Easing.linear,
          useNativeDriver: true,
        }).start(() => {
          animationRequests.clear('openCards')
          !!onAnimationEnd && onAnimationEnd()
          // playSound(newCards.length)
        })
      } else {
        animatedValue.setValue(toValue)
      }
    })
  }

  const highlight = (time, bestHandCards) => {
    // const indexes = []

    console.log(1, bestHandCards, bestHandCards.forEach)

    const indexes = bestHandCards
      .map(bestHandCard => cards.findIndex((card) => card === bestHandCard))
      .filter(index => index !== -1)

    HIGHLIGHT_INDICES.forEach(index => animatedHighlightCard[index].setValue(0))
    indexes.forEach(index => animatedHighlightCard[index].setValue(1))

    // bestHandCards.forEach(bestHandCard => {
    //   const index = cards.findIndex((card) => card === bestHandCard)
    //   if (index !== -1) indexes.push(index)
    //   console.log(bestHandCard, index, indexes)
    // })

    // bestHandCards.forEach(bestHandCard => {
    //   console.log(bestHandCard)
    //   const index = cards.findIndex((card) => card === bestHandCard)
    //   console.log(index)
    //   if (index !== -1) {
    //     indexes.push(index)
    //   }
    // })

    console.log(2, indexes)

    if (!indexes.length) {
      return null
    }

    console.log(3, indexes)

    // InteractionManager.runAfterInteractions(() => {
    // setHighlighted(indexes)
    // })

    console.log(4)
    if (time < HIGHLIGHT_DURATION) {
      console.log(5)
      time > 0 && animatedHighlightMain.setValue(time / HIGHLIGHT_DURATION)
      console.log(6)
      animationRequests.create('highlightCards', () => {
        console.log(7)
        !!onHighlightAnimationStart && onHighlightAnimationStart()
        console.log(8)
        Animated.timing(animatedHighlightMain, {
          toValue: 1,
          duration: HIGHLIGHT_DURATION - time,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => {
          console.log(9)
          animationRequests.clear('highlightCards')
          !!onHighlightAnimationEnd && onHighlightAnimationEnd()
        })
      })
    } else {
      console.log(10)
      animatedHighlightMain.setValue(1)
    }
  }

  useImperativeHandle(ref, () => ({
    open,
    highlight,
    reset,
  }))

  const getProgressValue = index => {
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
        return animatedValue.interpolate({
          inputRange: [steps.FLOP_POSITION, steps.FLOP],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })
    }
  }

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

    return cardsTemplate.map((el, index) => {
      const animatedShadow = getProgressValue(index).interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      })
      const translateX = getTranslateX(index)
      const offsetX = index >= 4 ? multiply(size.width / 4, resetX) : 0

      return {
        card: {
          opacity: multiply(getOpacity(index), reset),
          transform: [
            { translateX: multiply(resetX, x.initial) },
            { translateX: Animated.add(multiply(translateX, reset), offsetX) },
            { translateY: getTranslateY(index) },
            { scale: multiply(getScale(index), reset) },
          ],
        },
        shadow: {
          backgroundColor: 'transparent',
          ...shadow(animatedShadow)
        }
      }
    })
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
        style={style.card}
        shadow={style.shadow}
      />
    )
  }

  // const renderHighlightedItem = useCallback((index) => {
  //   const positionStyle = positionStyles[index]
  //
  //   const start = multiply(animatedHighlight, getProgressValue(index).interpolate({
  //     inputRange: [0.9, 1],
  //     outputRange: [0, 1],
  //     extrapolate: 'clamp',
  //   }))
  //   return (
  //     <Animated.View
  //       key={`highlight-${index}`}
  //       style={[
  //         positionStyle,
  //         styles.Highlight,
  //         {
  //           opacity: multiply(start, animatedValueReset.interpolate({
  //             inputRange: [stepsReset.START, stepsReset.END / 4],
  //             outputRange: [1, 0]
  //           }))
  //         }
  //       ]}
  //     />
  //   )
  // }, [animatedHighlight, animatedValueReset, positionStyles])

  return (
    <>
      {/* {highlighted.map(renderHighlightedItem)} */}
      {/* {[0, 1, 2, 3, 4].forEach(index => ( */}
      {/*  */}
      {/* ))} */}

      {HIGHLIGHT_INDICES.map(index => {
        const positionStyle = positionStyles[index]
        const opacityStyle = { opacity: multiply(animatedHighlightMain, animatedHighlightCard[index]) }
        return (
          <Animated.View key={`highlight-${index}`} style={[styles.Highlight, positionStyle.card, opacityStyle]}>
          </Animated.View>
        )
      })}

      {cardsTemplate.map(renderCardTemplate)}
    </>
  )
}), () => true)
