import { useMemo } from 'react'
import { Animated } from 'react-native'
import { Device, translateZ } from '@utils'
import { distanceToTable, marginX, perspective, size, steps, stepsReset } from './animation-open-cards.styles'

const {
  multiply,
} = Animated

const pointCenter = {
  y: Device.tableHeight / 2 - size.height / 2,
  x: Device.tableWidth / 2
}

const x = {
  initial: pointCenter.x - size.width / 2,
  firstCard: pointCenter.x - (size.width * 2.5 + marginX * 2),
}

const y = {
  initial: pointCenter.y + 130,
  opened: pointCenter.y - 40,
}

export const usePositionStyles = (cards: any[], value, animatedValueReset) => {
  const styles = useMemo(() => {
    const getAnimatedValue = index => {
      switch (index) {
        case 4:
          return value.interpolate({
            inputRange: [steps.TURN, steps.RIVER_POSITION, steps.RIVER, steps.END],
            outputRange: [0, 1, 1, 2],
            extrapolate: 'clamp',
          })
        case 3:
          return value.interpolate({
            inputRange: [steps.FLOP, steps.TURN_POSITION, steps.RIVER, steps.END],
            outputRange: [0, 1, 1, 2],
            extrapolate: 'clamp',
          })
        default:
          return value.interpolate({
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

    return cards.map((el, index) => ({
      opacity: multiply(getOpacity(index), reset),
      transform: [
        { translateX: getTranslateX(index) },
        { translateY: getTranslateY(index) },
        { scale: multiply(getScale(index), reset) },
      ],
    }))
  }, [animatedValueReset, cards, value])

  return styles
}
