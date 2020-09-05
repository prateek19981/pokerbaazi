import { useMemo } from 'react'
import { steps } from './animation-open-cards.styles'

export const useAnimatedValues = (cards, animatedValue) => {
  const animatedValues = useMemo(() => cards.map((el, index) => {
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
  }), [animatedValue, cards])

  return animatedValues
}
