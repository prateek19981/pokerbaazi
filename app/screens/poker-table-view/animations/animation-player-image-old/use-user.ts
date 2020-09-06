import { useCallback, useEffect, useRef, useState } from 'react'
import { Animated } from 'react-native'

const isNumber = num => typeof num === 'number'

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
  }, [animated])

  const onChangeUser = useCallback((time, newUser) => {
    animated.time = time

    if (!newUser) {
      toggleUser(newUser)
    } else {
      setUser(newUser)
    }
  }, [animated, toggleUser])

  useEffect(() => {
    if (user) {
      toggleUser(user)
    }
  }, [toggleUser, user])

  return {
    user,
    animatedMount: animated.value,
    setUser: onChangeUser
  }
}
