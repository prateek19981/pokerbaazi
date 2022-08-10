import React, { forwardRef, Ref, useRef, useImperativeHandle, useMemo } from 'react'
import { TextInput, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, useAnimatedProps } from 'react-native-reanimated'
import { Device, images } from '@utils'
import { CustomFastImage } from '../../../../../../components/custom-fast-image'
import { styles } from './bounty-chips.styles'
import { animateTiming } from '../../common/common'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'

export interface BountyChipsRef {
  show: (amount: number, animated?: boolean) => Promise<void>
  hide: (animated?: boolean) => Promise<void>
}

export interface BountyChipsProps {
  ref?: Ref<BountyChipsRef>
  duration: DURATION_TYPE
  visible?: boolean
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BountyChips: React.FunctionComponent<BountyChipsProps> = forwardRef((props, ref) => {
  const { visible = false, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0)

  const amountValue = useSharedValue<number>(null)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
    }
  })

  const amountProps = useAnimatedProps(() => {
    return {
      text: `${amountValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    show: async (amount: number, animated = true) => {
      if (amountValue.value !== amount) {
        amountValue.value = amount
      }
      await animateTiming(visibility, 1, animated && { duration: DURATION.BOUNTY_CHIP_SHOW })
    },

    hide: async (animated = true) => {
      await animateTiming(visibility, 0, animated && { duration: DURATION.BOUNTY_CHIP_HIDE })
    },
  }))

  return (
    <Animated.View style={[styles.Container, containerStyle]} >
      <CustomFastImage source={images['image_bounty_chip']} style={styles.Image} />
      <AnimatedTextInput animatedProps={amountProps} style={styles.Text} editable={false} underlineColorAndroid={null} />
    </Animated.View>
  )
})
