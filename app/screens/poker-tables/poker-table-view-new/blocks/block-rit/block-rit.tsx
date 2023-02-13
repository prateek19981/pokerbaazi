import React, { forwardRef, Ref, useImperativeHandle } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'
import { images, Device } from '@utils'
import { styles } from './block-rit.styles'
import { animateTiming } from '../common/common'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { DURATION_TYPE } from '../../poker-table-view-new.config'

export interface BlockRitRef {
  show: (animate?: boolean) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
}

export interface BlockRitProps {
  ref?: Ref<BlockRitRef>
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockRit: React.FunctionComponent<BlockRitProps> = forwardRef((props, ref) => {
  const { visible = false, blocksNotInitialized, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const containerStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibility.value,
      transform: [
        { scale: visibility.value },
      ]
    } : {
      opacity: visibility.value,
      scaleX: visibility.value,
      scaleY: visibility.value,
    }
  })

  useImperativeHandle(ref, () => ({
    show: async (animate = true) => {
      await animateTiming(visibility, 1, animate && { duration: DURATION.RIT_SHOW })
      await animateTiming(visibility, 0, animate && { duration: DURATION.RIT_HIDE, delay: DURATION.RIT_SHOW_DURATION })
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RIT_HIDE })
    },

    reset: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.RESET })
    },

  }))

  return (
    <ReanimatedFastImage style={[styles.Container, styles.Image, containerStyle]} source={images['image_rit_background'] } />
  )
})
