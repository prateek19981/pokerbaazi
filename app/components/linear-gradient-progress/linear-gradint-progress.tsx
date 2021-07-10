import React, { useEffect, useRef } from 'react'
import { Animated, View } from 'react-native'
import { styles } from './linear-gradint-progress.styles'
import Svg, { LinearGradient, Rect, Stop } from 'react-native-svg'
import { Device } from '@utils'

interface LinearGradientProgressProps {
  width: number
  progress: number
  startColor: string
  endColor: string
}

export const LinearGradientProgress: React.FunctionComponent<LinearGradientProgressProps> = (props) => {
  const { progress, width, startColor, endColor } = props

  const animatedWidth = useRef(new Animated.Value(2 * Device.screenWidth)).current
  const fill = () => {
    Animated.timing(animatedWidth, {
      toValue: width - width * progress / 100,
      duration: 500,
      useNativeDriver: false
    }).start()
  }

  useEffect(() => {
    animatedWidth.setValue(width - width * progress / 100)
  }, [])

  useEffect(() => {
    fill()
  }, [progress])

  return (
    <View style={[styles.ProgressBox, { width }]}>
      <Animated.View style={[styles.ProgressFilled, { width: animatedWidth }]}/>
      <View style={styles.SvgContainer}>
        <Svg height="100%" width={"100%"} viewBox={`50 0 100 100`}>
          <LinearGradient id="Gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={'5000'} y2="0">
            <Stop offset="0.5" stopColor={startColor} stopOpacity="0.8" />
            <Stop offset="1" stopColor={endColor} stopOpacity="0.8" />
          </LinearGradient>
          <Rect
            x="0"
            y="0"
            rx={'50'}
            ry={'50'}
            width={"200%"}
            height={"100"}
            stroke="red"
            strokeWidth="0"
            fill="url(#Gradient)"
          />
        </Svg>
      </View>
    </View>
  )
}
