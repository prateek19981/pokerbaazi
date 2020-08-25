import { useMemo } from 'react'
import { Animated } from 'react-native'
import { translateZ } from './components/animated'
import { tableDimensions } from '../../adjuster'
import { size, scaleRatio, distanceToTable, perspective, steps, marginX } from './animation-open-cards.styles'

const {
  multiply,
} = Animated

const x = {
  initial: tableDimensions.width / 2 + size.width / 2,
  firstCard: tableDimensions.width / 2 - (size.width * 2.5 + marginX * 4),
}
const y = {
  initial: 280 * scaleRatio,
  opened: 200 * scaleRatio,
}

export const usePositionStyles = (cards: any[], value) => {
  const styles = useMemo(() => {
    const getAnimatedValue = index => {
      switch (index) {
        case 4:
          return value.interpolate({
            inputRange: [steps.TURN, steps.RIVER_POSITION],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })
        case 3:
          return value.interpolate({
            inputRange: [steps.FLOP, steps.TURN_POSITION],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })
        default:
          return value.interpolate({
            inputRange: [steps.START, steps.FLOP],
            outputRange: [0, 2],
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
            inputRange: [0, 0.4, 2, 3],
            outputRange: [0, 1, 1, 0],
          })
        case 1:
        case 0:
          return animatedValue.interpolate({
            inputRange: [0, 0.99, 1, 2, 3],
            outputRange: [0, 0, 1, 1, 0],
          })
        default:
          return animatedValue.interpolate({
            inputRange: [0, 0.4, 2, 3],
            outputRange: [0, 1, 1, 0],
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

    return cards.map((el, index) => ({
      opacity: getOpacity(index),
      transform: [
        { translateX: getTranslateX(index) },
        { translateY: getTranslateY(index) },
        { scale: getScale(index) },
      ],
    }))
  }, [])

  return styles
}
