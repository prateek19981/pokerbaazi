import React, { forwardRef, memo, Ref, RefObject, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { Device } from '@utils'
import { LayoutChangeEvent } from 'react-native/Libraries/Types/CoreEventTypes'
import { styles } from './shimmer.styles'
import { CustomView } from '@components'

const DELAY = 500
const DURATION = 1500
const INITIAL_POSITION = -50

export interface IShimmerComponentRef {
  animateShimmer: (duration?: number) => void
  reset: () => void
}

export interface IShimmerComponentProps {
  ref?: RefObject<IShimmerComponentRef>
  isAuto?: boolean
  delay?: number
  duration?: number
  initialPosition?: number
  finalPosition?: number
  onLayout?: ((event: LayoutChangeEvent) => void) | undefined
  highlightContainerStyle?: StyleProp<ViewStyle>
  highlightInnerContainerStyle1?: StyleProp<ViewStyle>
  highlightInnerContainerStyle2?: StyleProp<ViewStyle>
}

const ShimmerComponent = forwardRef((props: IShimmerComponentProps, ref: Ref<IShimmerComponentRef>) => {
  const {
    isAuto = true,
    highlightContainerStyle,
    highlightInnerContainerStyle1,
    highlightInnerContainerStyle2,
    delay = DELAY,
    duration = DURATION,
    initialPosition = INITIAL_POSITION,
    finalPosition = Device.screenWidth,
    onLayout
  } = props

  const translateX = useSharedValue(initialPosition, true)

  const translateStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: '-20deg' }
    ]
  }))

  useEffect(() => {
    if (isAuto) {
      translateX.value = withRepeat(withTiming(finalPosition, { duration }), -1)
    }
  }, [])

  const reset = useRef(() => {
    translateX.value = withTiming(initialPosition, { duration: 10 })
  }).current

  const animateShimmer = useCallback((animDuration = DURATION) => {
    if (isAuto) return

    translateX.value = withDelay(delay, withTiming(finalPosition, { duration: animDuration }, (finished) => {
      if (finished) runOnJS(reset)()
    }))
  }, [isAuto])

  useImperativeHandle(ref, () => ({ reset, animateShimmer }))

  return (
    <Reanimated.View style={[styles.UserHighlightContainer, highlightContainerStyle, translateStyle]} onLayout={onLayout}>
      <CustomView style={[styles.UserHighlight1, highlightInnerContainerStyle1]}/>
      <CustomView style={[styles.UserHighlight2, highlightInnerContainerStyle2]}/>
    </Reanimated.View>
  )
})

export const Shimmer = memo(ShimmerComponent)
