import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { Extrapolation, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { TextInput } from 'react-native'
import { images } from '@utils'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { styles } from './block-time-extra.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { Device } from '@baazi-games/rn-utils-device'

export interface BlockTimeExtraProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockTimeExtraRef>,
}

export interface BlockTimeExtraRef {
  show: (animate: boolean, time: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  tick: (time: number) => void
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockTimeExtra = forwardRef((props: BlockTimeExtraProps, ref: Ref<BlockTimeExtraRef>) => {
  const { duration: DURATION } = props

  const visibility = useSharedValue(0)
  const spinning = useSharedValue('00')
  const bump = useSharedValue(0)

  const style = useAnimatedStyle(() => {
    const scale = interpolate(bump.value, [0, 0.5, 1], [1, 1.1, 1], Extrapolation.CLAMP)
    const rotate = interpolate(bump.value, [0, 0.25, 0.5, 0.75, 1], [0, -15, 0, 15, 0], Extrapolation.CLAMP)
    return Device.isIOS ? {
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
    spinning.value = `0${time}`.slice(-2)
  }

  const spinningValue = useAnimatedProps(() => {
    return {
      text: `${spinning.value}`
    } as any
  }, [])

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
      <AnimatedTextInput animatedProps={spinningValue} style={styles.Text} textAlignVertical={'center'} editable={false} underlineColorAndroid={null} />
    </Animated.View>
  )

})
