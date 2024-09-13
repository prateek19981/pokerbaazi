import React, { ForwardedRef, forwardRef, JSX, MutableRefObject, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, EasingFunction, View, ViewStyle } from 'react-native'
import { G, Path, Svg } from 'react-native-svg'

import { colors } from '@theme'
import { isNumber } from '@utils'

const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians)
  }
}

const calculateCirclePath = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
  const start = polarToCartesian(x, y, radius, endAngle * 0.9999)
  const end = polarToCartesian(x, y, radius, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  const d = ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y]
  return d.join(' ')
}

const clampFill = (fill: number) => Math.min(100, Math.max(0, fill))

interface CircularProgressComponentProps {
  size: number
  width: number
  fill: number
  tintColor?: string
  backgroundColor?: string
  style?: ViewStyle
  backgroundWidth?: number
  tintTransparency?: boolean
  rotation?: number
  arcSweepAngle?: number
  children?: FunctionType
  childrenContainerStyle?: ViewStyle
  padding?: number
  renderCap?: FunctionType
  dashedBackground?: { width: number; gap: number }
  dashedTint?: { width: number; gap: number }
  lineCap?: 'butt' | 'round' | 'square'
  fillLineCap?: 'butt' | 'round' | 'square'
}

class CircularProgressComponent extends React.PureComponent<CircularProgressComponentProps> {
  render() {
    const {
      size,
      width,
      backgroundWidth,
      tintColor = colors.palette.black,
      tintTransparency = true,
      backgroundColor,
      style,
      rotation = 0,
      lineCap = 'butt',
      fillLineCap = lineCap,
      arcSweepAngle = 360,
      fill,
      padding = 0,
      renderCap,
      dashedBackground = { width: 0, gap: 0 },
      dashedTint = { width: 0, gap: 0 }
    } = this.props

    const maxWidthCircle = backgroundWidth ? Math.max(width, backgroundWidth) : width
    const sizeWithPadding = size / 2 + padding / 2
    const radius = size / 2 - maxWidthCircle / 2 - padding / 2

    const currentFillAngle = (arcSweepAngle * clampFill(fill)) / 100
    const backgroundPath = calculateCirclePath(sizeWithPadding, sizeWithPadding, radius, tintTransparency ? 0 : currentFillAngle, arcSweepAngle)
    const circlePath = calculateCirclePath(sizeWithPadding, sizeWithPadding, radius, 0, currentFillAngle)
    const coordinate = polarToCartesian(sizeWithPadding, sizeWithPadding, radius, currentFillAngle)

    const cap: any = renderCap ? renderCap({ center: coordinate }) : null

    const strokeDasharrayTint = dashedTint.gap > 0 ? Object.values(dashedTint).map((value) => Number(value)) : undefined

    const strokeDasharrayBackground = dashedBackground.gap > 0 ? Object.values(dashedBackground).map((value) => Number(value)) : undefined

    return (
      <View style={style}>
        <Svg width={size + padding} height={size + padding}>
          <G rotation={rotation} originX={(size + padding) / 2} originY={(size + padding) / 2}>
            <Path
              d={backgroundPath}
              stroke={backgroundColor}
              strokeWidth={backgroundWidth || width}
              strokeLinecap={lineCap}
              strokeDasharray={strokeDasharrayBackground}
              fill="transparent"
            />
            <Path
              d={circlePath}
              stroke={tintColor}
              strokeWidth={width}
              strokeLinecap={fillLineCap}
              strokeDasharray={strokeDasharrayTint}
              fill="transparent"
            />
            {cap}
          </G>
        </Svg>
      </View>
    )
  }
}

export interface CircularProgressRef {
  setNativeProps?: MutableRefObject<(nativeProps: any) => any>
  animate: (value: number, duration?: number, easing?: EasingFunction) => void
}

interface CircularProgressProps {
  value?: number
  fill?: number
  size?: number
  width: number
  maxValue?: number
  rotation?: number
  defaultDuration?: number
  defaultEasing?: EasingFunction
  tintColor?: string
  tintColorSecondary?: string
  backgroundColor?: string
  onAnimationComplete?: FunctionType
  style?: ViewStyle
  renderCap?: () => JSX.Element
  initialValue?: number
  arcSweepAngle?: number
}

const AnimatedCircularProgress = Animated.createAnimatedComponent(CircularProgressComponent)

export const CircularProgress = forwardRef((props: CircularProgressProps, ref: ForwardedRef<CircularProgressRef>) => {
  const {
    size,
    value = 0,
    tintColor =  colors.palette.transparent,
    tintColorSecondary,
    defaultDuration = 1000,
    defaultEasing = Easing.linear,
    onAnimationComplete,
    initialValue = 0,
    arcSweepAngle = 360,
    ...rest
  } = props

  const animatedProgress = useRef(new Animated.Value(initialValue)).current

  const animate = useRef((toValue: number | undefined, duration = defaultDuration, easing = defaultEasing) => {
    if (!toValue || !isNumber(toValue) || isNaN(toValue) || toValue < 0 || toValue > 100) toValue = value

    const useNativeDriver = false

    if (duration) {
      Animated.timing(animatedProgress, {
        toValue,
        easing,
        duration,
        useNativeDriver
      }).start(onAnimationComplete)
    } else {
      animatedProgress.setValue(toValue)
      onAnimationComplete && onAnimationComplete()
    }

  }).current

  const animateColor = useMemo(() => {
    if (!tintColorSecondary) {
      return tintColor
    }

    return animatedProgress.interpolate({
      inputRange: [0, 100],
      outputRange: [tintColor, tintColorSecondary]
    })
  }, [tintColor])

  useImperativeHandle(ref, () => ({ animate }))

  return <AnimatedCircularProgress size={Number(size) * 2} fill={animatedProgress} tintColor={animateColor} arcSweepAngle={arcSweepAngle} {...rest} />
})
