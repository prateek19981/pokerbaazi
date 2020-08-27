import { useRef, useState, useEffect, useCallback } from 'react'
import {
  Animated,
} from 'react-native'
import isNumber from 'lodash/isNumber'

export const useUser = () => {
  const animated = useRef({
    value: new Animated.Value(0),
    time: 0,
  }).current

  const [user, setUser] = useState(null)

  const toggleUser = useCallback((newUser) => {
    const toValue = newUser ? 1 : 0

    const removeUser = () => {
      if (!newUser) {
        setUser(newUser)
      }
    }

    if (isNumber(animated.time)) {
      const duration = animated.time < 100 ? 100 - animated.time : 0

      Animated.timing(animated.value, {
        toValue,
        duration,
        useNativeDriver: true,
      }).start(removeUser)
    } else {
      animated.value.setValue(toValue)
      removeUser()
    }
    animated.time = 0
  }, [])

  const onChangeUser = useCallback((time, newUser) => {
    animated.time = time

    if (!newUser) {
      toggleUser(newUser)
    } else {
      setUser(newUser)
    }
  }, [])

  useEffect(() => {
    if (user) {
      toggleUser(user)
    }
  }, [user])

  return {
    user,
    animatedMount: animated.value,
    setUser: onChangeUser
  }
}
