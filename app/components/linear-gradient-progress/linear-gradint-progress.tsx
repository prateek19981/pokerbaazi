import React from 'react'
import { Animated, View } from 'react-native'
import { styles } from './linear-gradint-progress.styles'
import Svg, { LinearGradient, Rect, Stop } from 'react-native-svg'

interface LinearGradientProgressProps {
  width: number
  progress: number
  startColor: string
  endColor: string
}

export const LinearGradientProgress: React.FunctionComponent<LinearGradientProgressProps> = (props) => {
  const { progress, width, startColor, endColor } = props

  // const animatedWidth = useRef(new Animated.Value(0)).current

  // const fill = () => {
  //   Animated.timing(animatedWidth, {
  //     toValue: progress / 100,
  //     duration: 250,
  //     useNativeDriver: false
  //   }).start()
  // }

  // useEffect(() => {
  //   // console.warn(progress, width / 100 * progress)
  //   fill()
  // }, [progress])
  // 1 - 50
  // 2 - 40
  // 10 - 4.5
  // 20 - 2
  // 25 - 1.5
  // 40 - 0.75
  // 50 - 0.5
  // 75 - 0.175
  // transform: [{
  //   scaleX: animatedWidth
  // }, {
  //   translateX: Animated.multiply(Animated.subtract(1, animatedWidth), width * 0.5)
  // }]

  return (
    <View style={[styles.ProgressBox, { width }]}>
      <Animated.View style={[styles.ProgressFilled, { width: `${progress}%` }]}>
        <Svg height="100%" width={"100%"} viewBox={`50 0 100 100`}>
          <LinearGradient id="Gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={'2000'} y2="0">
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
      </Animated.View>
    </View>
  )
}
