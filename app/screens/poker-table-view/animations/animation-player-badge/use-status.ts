import { useCallback, useRef } from 'react'
import { Animated } from 'react-native'
import isNumber from 'lodash/isNumber'
import get from 'lodash/get'

export const useStatus = () => {
  const self = useRef({
    prevStatus: 'none',
  }).current

  const statuses = useRef({
    sitOut: new Animated.Value(0),
    disconnected: new Animated.Value(0),
    WaitForBB: new Animated.Value(0),
    fold: new Animated.Value(0),
  }).current

  const setStatus = useCallback((time, newStatus) => {
    if (self.prevStatus === newStatus) {
      return
    }

    const statusValue = get(statuses, newStatus)
    const prevStatusValue = get(statuses, self.prevStatus)

    self.prevStatus = newStatus

    if (isNumber(time)) {
      const duration = time < 200 ? 200 - time : 0
      const animations = []

      if (statusValue) {
        animations.push(Animated.timing(statusValue, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }))
      }

      if (prevStatusValue) {
        animations.push(Animated.timing(prevStatusValue, {
          toValue: 0,
          duration,
          useNativeDriver: true,
        }))
      }

      Animated.parallel(animations).start()
    } else {
      statusValue.setValue(1)
      if (prevStatusValue) {
        prevStatusValue.setValue(0)
      }
    }
  }, [self, statuses])

  return { setStatus, statuses }
}
