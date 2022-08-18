import React, { forwardRef, Ref, useImperativeHandle } from 'react'
import { useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'
import { images, Device } from '@utils'
import { styles } from './block-rit.styles'
import { animateTiming } from '../common/common'
import { ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { DURATION_TYPE } from '../../poker-table-view-new.config'

export interface BlockRitRef {
  show: (animated?: boolean) => Promise<void>
  hide: (animated?: boolean) => Promise<void>
  reset: (animation?: boolean) => Promise<void>
}

export interface BlockRitProps {
  ref?: Ref<BlockRitRef>
  visible?: boolean
  duration: DURATION_TYPE
  style?: StyleProp<ViewStyle>
}

export const BlockRit: React.FunctionComponent<BlockRitProps> = forwardRef((props, ref) => {
  const { visible = false, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
      transform: [
        { scale: visibility.value },
      ]
    }
  })

  useImperativeHandle(ref, () => ({
    show: async (animated = true) => {

      await animateTiming(visibility, 1, animated && { duration: DURATION.RIT_SHOW })
    },

    hide: async (animated = true) => {
      await animateTiming(visibility, 0, animated && { duration: DURATION.RIT_HIDE })
    },

    reset: async (animation = true) => {
      await animateTiming(visibility, 0, animation && { duration: DURATION.RESET })
    },

  }))

  return (
    <ReanimatedFastImage style={[styles.Container, styles.Image, containerStyle]} source={images['image_rit_background'] } />
  )
})
