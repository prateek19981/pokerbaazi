import React, { useEffect, useRef } from 'react'
import { Animated, Easing } from 'react-native'

import { flatListStyles as styles } from './animated-flat-list.styles'

export const EmptyListComponent = ({ isVisible, children }) => {
  const opacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const animation = Animated.timing(opacity, {
      toValue: isVisible ? 1 : 0,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: true,
    })

    animation.start()

    return () => {
      animation.stop()
    }
  }, [isVisible])

  return (
    <Animated.View style={[styles.Empty, { opacity }]} pointerEvents="none">
      {children}
    </Animated.View>
  )
}
