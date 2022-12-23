import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { Platform, TextInput, TextStyle, StyleProp } from 'react-native'
import Animated, { useAnimatedStyle, useAnimatedProps, useSharedValue } from 'react-native-reanimated'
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

    show: async (animate, handStrength) => {
      inputValue.value = handStrength
      await animateTiming(visibility, 1, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_SHOW })
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.PLAYER_HAND_STRENGTH_HIDE })
      inputValue.value = `0`
    },

    reset: async (animate = true) => {
      if (visibility.value === 0) return
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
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
