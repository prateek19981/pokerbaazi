import React, { forwardRef, useImperativeHandle, Ref } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, useAnimatedProps } from 'react-native-reanimated'
import { TextInput } from 'react-native'
import { images } from '@utils'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { styles } from './block-time-extra.styles'
import { animateTiming } from '../common/common'
import { DURATION_TYPE } from '../../poker-table-view-new.config'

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

  const style = useAnimatedStyle(() => ({ opacity: visibility.value }))

  const updateTextAmount = (time: number) => {
    spinning.value = `0${time}`.slice(-2)
  }

  const textLabelProps = useAnimatedProps(() => {
    return { text: `${spinning.value}` || `00` } as any
  })

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, time: number) => {
      updateTextAmount(time)
      await animateTiming(visibility, 1, animate && { duration: DURATION.TIME_EXTRA_SHOW })
    },

    hide: async (animate: boolean) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.TIME_EXTRA_HIDE })
    },

    tick: (time: number) => {
      updateTextAmount(time)
    },

  }))

  return (
    <Animated.View style={[styles.Container, style]}>
      <CustomFastImage style={styles.Icon} resizeMode={'contain'} source={images['image_extra_time']} />
      <AnimatedTextInput animatedProps={textLabelProps} style={styles.Text} textAlignVertical={'center'} editable={false} underlineColorAndroid={null} />
    </Animated.View>
  )

})
