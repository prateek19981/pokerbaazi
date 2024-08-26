import React, { forwardRef, memo, Ref, RefObject, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated'
import { Device } from '@utils'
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
}

const ShimmerComponent = forwardRef((props: IShimmerComponentProps, ref: Ref<IShimmerComponentRef>) => {
  const { isAuto = true } = props

  const translateX = useSharedValue(INITIAL_POSITION)

  const translateStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: '-20deg' }
    ]
  }))

  useEffect(() => {
    if (isAuto) {
      translateX.value = withRepeat(withTiming(Device.screenWidth, { duration: DURATION }), -1)
    }
  }, [])

  const reset = useRef(() => {
    translateX.value = withTiming(INITIAL_POSITION, { duration: 10 })
  }).current

  const animateShimmer = useCallback((duration = DURATION) => {
    if (isAuto) return

    translateX.value = withDelay(DELAY, withTiming(Device.screenWidth,
      { duration },
      finished => {
        if (finished) runOnJS(reset)()
      }
    ))
  }, [isAuto])

  useImperativeHandle(ref, () => ({ reset, animateShimmer }))

  return (
    <Reanimated.View style={[styles.UserHighlightContainer, translateStyle]}>
      <CustomView style={styles.UserHighlight1}/>
      <CustomView style={styles.UserHighlight2}/>
    </Reanimated.View>
  )
})

export const Shimmer = memo(ShimmerComponent)
