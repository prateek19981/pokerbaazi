import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'

import { styles } from './pulsating-dot.styles'

export interface PulsatingDotProps {
}

export const Dot: FunctionComponent<PulsatingDotProps> = (props) => {

  const activeScaleValue = useRef(new Animated.Value(1)).current
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: 2,
          useNativeDriver: true,
        }),
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: 1,
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [])
  return (
    <>
        <View style={styles.AnimatedActiveIndicatorView}>
          <View style={styles.ActiveIndicator} />
          <Animated.View
            style={[
              styles.ActiveIndicator,
              styles.AnimatedActiveIndicator,
              { transform: [{ scale: activeScaleValue }] },
            ]}
          />
          </View>
    </>
  )
}

export const PulsatingDot = React.memo(Dot)
