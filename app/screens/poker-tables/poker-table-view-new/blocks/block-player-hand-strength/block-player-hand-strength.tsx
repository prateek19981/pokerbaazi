import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, TextStyle, StyleProp } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-player-hand-strength.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'

export interface BlockPlayerHandStrengthRef {
  show: (animate: boolean, handStrength: string) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

export interface BlocPlayerHandStrengthProps {
  ref?: Ref<BlockPlayerHandStrengthRef>
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<Animated.AnimateStyle<StyleProp<TextStyle>>>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockPlayerHandStrength: React.FunctionComponent<BlocPlayerHandStrengthProps> = forwardRef((props, ref) => {
  const { visible = false, style, duration: DURATION } = props

  const inputPotRef = useRef(null)

  const visibility = useSharedValue(visible ? 1 : 0, true)
  const visibilityRef = useRef(!!visible)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate, handStrength) => {
      inputPotRef?.current?.setNativeProps({ text: `${handStrength}` })
      await animateTiming(visibility, 1, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_SHOW })
      visibilityRef.current = true
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_HIDE })
      inputPotRef?.current?.setNativeProps({ text: `${0}` })
      visibilityRef.current = false
    },

    reset: async (animate = true) => {
      if (!visibilityRef.current) return
      visibilityRef.current = false
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
      inputPotRef?.current?.setNativeProps({ text: `${0}` })
    },
  }))

  return (
    <AnimatedTextInput
      ref={inputPotRef}
      style={[styles.HandStrengthInput, style, containerStyle]}
      editable={false}
      underlineColorAndroid={null}
    />
  )
})
