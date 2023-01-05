import React, { forwardRef, Ref, useRef, useImperativeHandle } from 'react'
import { TextInput } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { images } from '@utils'
import { CustomFastImage } from '../../../../../../components/custom-fast-image'
import { styles } from './bounty-chips.styles'
import { animateTiming } from '../../common/common'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'

export interface BountyChipsRef {
  show: (animate: boolean, amount: number) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface BountyChipsProps {
  ref?: Ref<BountyChipsRef>
  duration: DURATION_TYPE
  visible?: boolean
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BountyChips: React.FunctionComponent<BountyChipsProps> = forwardRef((props, ref) => {
  const { visible = false, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const amountValue = useRef<number>(null)
  const amountRef = useRef(null)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibility.value,
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, amount: number) => {
      if (amountValue.current !== amount) {
        amountValue.current = amount
        amountRef?.current?.setNativeProps({ text: `${amount}` })
      }
      await animateTiming(visibility, 1, animate && { duration: DURATION.BOUNTY_CHIP_SHOW })
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.BOUNTY_CHIP_HIDE })
    },

  }))

  return (
    <Animated.View style={[styles.Container, containerStyle]} >
      <CustomFastImage source={images['image_bounty_chip']} style={styles.Image} />
      <AnimatedTextInput ref={amountRef} style={styles.Text} editable={false} underlineColorAndroid={null} />
    </Animated.View>
  )
})
