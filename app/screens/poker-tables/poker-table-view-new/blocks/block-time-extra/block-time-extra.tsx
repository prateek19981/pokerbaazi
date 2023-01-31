import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { images } from '@utils'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { styles } from './block-time-extra.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomTextInput } from "@components"

export interface BlockTimeExtraProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockTimeExtraRef>,
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export interface BlockTimeExtraRef {
  show: (animate: boolean, time: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  tick: (time: number) => void
}

export const BlockTimeExtra = forwardRef((props: BlockTimeExtraProps, ref: Ref<BlockTimeExtraRef>) => {
  const { blocksNotInitialized, duration: DURATION } = props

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
      // rotate: `${rotate}deg`,
    }
  })

  const updateTextAmount = (time: number) => {
    const text = `0${time}`.slice(-2)
    spinningRef?.current?.setNativeProps({ text: `${text}` })
  }

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, time: number) => {
      updateTextAmount(time)
      await animateTiming(visibility, 1, animate && { duration: DURATION.TIME_EXTRA_SHOW })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.TIME_EXTRA_HIDE })
    },

    tick: async (time: number) => {
      updateTextAmount(time)
      bump.value = 0
      await animateTiming(bump, 1, { duration: 500 })
      bump.value = 0
    },

  }))

  return (
    <Animated.View style={[styles.Container, style]}>
      <CustomFastImage style={styles.Icon} resizeMode={'contain'} source={images['image_extra_time']} />
      <CustomTextInput ref={spinningRef} style={styles.Text} textAlignVertical={'center'} editable={false} underlineColorAndroid={null} value='00' />
    </Animated.View>
  )

})
