import React, { useEffect } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Animated, { Easing, interpolate, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated'
import Svg, { Path } from 'react-native-svg'

const AnimatedPath = Animated.createAnimatedComponent(Path)

type HalfArcProgressProps = {
  size?: number // Diameter of the arc
  strokeWidth?: number // Thickness of the arc
  progress?: number // Progress value between 0 and 1
  backgroundColor?: string // Background arc color
  progressColor?: string // Progress arc color
  style?: StyleProp<ViewStyle> // Additional styling for the container
  ANIMATION_DURATION?: number
}

const HalfArcProgress: React.FC<HalfArcProgressProps> = ({
  size = 170,
  strokeWidth = 10,
  progress = 0.5,
  backgroundColor = '#e6e6e6',
  progressColor = '#3498db',
  style = {},
  ANIMATION_DURATION = 600
}) => {
  const radius = (size - strokeWidth) / 2 // Radius of the arc
  const circumference = Math.PI * radius // Circumference of half a circle
  const animatedProgress = useSharedValue(0) // Animated progress value

  useEffect(() => {
    animatedProgress.value = withTiming(progress, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear
    })
  }, [progress, ANIMATION_DURATION])

  // Create a half-arc path
  const createHalfArcPath: () => string = () => {
    const startX = size / 2 - radius // Start position on the left
    const startY = size / 2 // Vertically centered
    const endX = size / 2 + radius // End position on the right
    const endY = size / 2

    return `M ${startX},${startY}
            A ${radius},${radius} 0 0 1 ${endX},${endY}` // Arc path using SVG commands
  }

  const arcPath = createHalfArcPath()

  // Animated properties for progress
  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = interpolate(animatedProgress.value, [0, 1], [circumference, 0])
    return { strokeDashoffset }
  })

  return (
    <View style={style}>
      <Svg width={size} height={size / 2 + 6}>
        {/* Background arc */}
        <Path
          d={arcPath} // Background path
          stroke={backgroundColor} // Background arc color
          strokeWidth={strokeWidth} // Arc thickness
          strokeLinecap="round" // Rounded ends for the background
          fill="none"
        />
        {/* Animated progress arc */}
        <AnimatedPath
          d={arcPath} // Progress path
          stroke={progressColor} // Progress arc color
          strokeWidth={strokeWidth} // Arc thickness
          strokeLinecap="round" // Rounded ends for the progress
          strokeDasharray={circumference} // Arc length for progress animation
          animatedProps={animatedProps} // Animated props for the arc
          fill="none"
        />
      </Svg>
    </View>
  )
}

export default HalfArcProgress
