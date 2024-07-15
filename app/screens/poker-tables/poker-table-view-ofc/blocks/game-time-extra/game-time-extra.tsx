import { colors } from '@theme'
import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming, Device, images } from '@utils'
import { styles } from './game-time-extra.styles'
import { CustomReanimatedImageBackground, CustomTextInput } from '@components'
import { DURATION_BLOCKS } from '../../../poker-table-view/poker-table-view.config'
import { View } from 'react-native'

export interface GameTimeExtraProps {
  ref?: Ref<GameTimeExtraRef>,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface GameTimeExtraRef {
  show: (animate: boolean, time: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  tick: (time: number) => void
}

export const GameTimeExtra = forwardRef((props: GameTimeExtraProps, ref: Ref<GameTimeExtraRef>) => {
  const { blocksNotInitialized } = props
  const visibility = useSharedValue(0, true)
  const spinningRef = useRef(null)
  const bump = useSharedValue(0, true)

  const style = useAnimatedStyle(() => {
    const scale = interpolate(bump.value, [0, 0.5, 1], [1, 1.1, 1], Extrapolation.CLAMP)
    const rotate = interpolate(bump.value, [0, 0.25, 0.5, 0.75, 1], [0, -15, 0, 15, 0], Extrapolation.CLAMP)

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { scale },
        { rotate: `${rotate}deg` }
      ]
    } : {
      opacity: visibility.value,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const updateTextAmount = (time: number) => {
    const text = `0${time}`.slice(-2)
    spinningRef?.current?.setNativeProps({ text: `${text}` })
  }

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, time: number) => {
      updateTextAmount(time)
      await animateTiming(visibility, 1, animate && { duration: DURATION_BLOCKS.TIME_EXTRA_SHOW })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION_BLOCKS.TIME_EXTRA_HIDE })
    },

    tick: async (time: number) => {
      updateTextAmount(time)
      bump.value = 0
      await animateTiming(bump, 1, { duration: 500 })
      bump.value = 0
    },

  }))

  return (
    <View style={styles.Container} pointerEvents={'none'}>
      <CustomReanimatedImageBackground style={[styles.Icon, style]} contentFit={'contain'} source={images['image_extra_time']}>
        <CustomTextInput ref={spinningRef} style={styles.Text} textAlignVertical={'center'} editable={false} underlineColorAndroid={colors.palette.transparent} value='00' />
      </CustomReanimatedImageBackground>
    </View>
  )

})
