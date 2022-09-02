import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, TextStyle, StyleProp } from 'react-native'
import Animated, { useAnimatedStyle, useAnimatedProps, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-player-hand-strength.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'

export interface BlockPlayerHandStrengthRef {
  show: (handStrength: string, animated: boolean) => Promise<void>
  hide: (animated: boolean) => Promise<void>
  reset: (animation?: boolean) => Promise<void>
}

export interface BlocPlayerHandStrengthProps {
  ref?: Ref<BlockPlayerHandStrengthRef>
  duration: DURATION_TYPE
  visible?: boolean
  style?: StyleProp<Animated.AnimateStyle<StyleProp<TextStyle>>>
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockPlayerHandStrength: React.FunctionComponent<BlocPlayerHandStrengthProps> = forwardRef((props, ref) => {
  const { visible = false, style, duration: DURATION } = props

  const inputValue = useSharedValue<string>('0')

  const visibility = useSharedValue(visible ? 1 : 0)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
    }
  })

  const inputPotProps = useAnimatedProps(() => {
    return {
      text: `${inputValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    show: async (handStrength, animated = true) => {
      inputValue.value = handStrength
      await animateTiming(visibility, 1, animated && { duration: DURATION.PLAYER_HAND_STRENGTH_SHOW })
    },

    hide: async (animated = true) => {
      await animateTiming(visibility, 0, animated && { duration: DURATION.PLAYER_HAND_STRENGTH_HIDE })
      inputValue.value = `0`
    },

    reset: async (animation = true) => {
      if (visibility.value === 0) return
      await animateTiming(visibility, 0, animation && { duration: DURATION.RESET })
      inputValue.value = `0`
    },
  }))

  return (
    <AnimatedTextInput
      animatedProps={inputPotProps}
      style={[styles.HandStrengthInput, style, containerStyle]}
      editable={false}
      underlineColorAndroid={null}
    />
  )
})
