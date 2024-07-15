import React, { forwardRef, Ref, useImperativeHandle } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ReanimatedCustomImage } from '../../../../../components'
import { animateTiming, images } from '../../../../../utils'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { styles } from './block-rit.styles'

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
}

export const BlockRit: React.FunctionComponent<BlockRitProps> = forwardRef((props, ref) => {
  const { visible = false, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
      transform: [{ scale: visibility.value }],
    }
  }, [visibility])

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

  return <ReanimatedCustomImage style={[styles.Container, styles.Image, containerStyle]} source={images['image_rit_background']} />
})
