import { useCallback, useRef } from 'react'
import { Animated } from 'react-native'
import isNumber from 'lodash/isNumber'
import get from 'lodash/get'

export const useTurns = () => {
  const self = useRef({
    prevTurn: 'none',
  }).current

  const turns = useRef({
    call: new Animated.Value(0),
    fold: new Animated.Value(0),
    raise: new Animated.Value(0),
    allin: new Animated.Value(0),
  }).current

  const setTurn = useCallback((time, newTurn) => {
    if (self.prevTurn === newTurn) {
      return
    }

    const turnValue = get(turns, newTurn)
    const prevTurnValue = get(turns, self.prevTurn)

    self.prevTurn = newTurn

    if (isNumber(time)) {
      const duration = time < 200 ? 200 - time : 0
      const animations = []

      if (turnValue) {
        animations.push(Animated.timing(turnValue, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }))
      }

      if (prevTurnValue) {
        animations.push(Animated.timing(prevTurnValue, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }))
      }

      Animated.parallel(animations).start()
    } else {
      turnValue.setValue(1)
      if (prevTurnValue) {
        prevTurnValue.setValue(0)
      }
    }
  }, [self, turns])

  return { setTurn, turns }
}
