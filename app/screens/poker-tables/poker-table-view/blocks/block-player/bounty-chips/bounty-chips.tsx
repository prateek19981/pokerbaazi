import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated from 'react-native-reanimated'
import { images } from '@utils'
import { styles } from './bounty-chips.styles'
import { DURATION_TYPE } from '../../../poker-table-view.config'
import { CustomImage, CustomText } from '@components'
import { View } from 'react-native'

export interface BountyChipsRef {
  show: (animate: boolean, amount: any) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface BountyChipsProps {
  ref?: Ref<BountyChipsRef>
  duration: DURATION_TYPE
  visible?: boolean
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BountyChips: React.FunctionComponent<BountyChipsProps> = forwardRef((props, ref) => {

  const [amount, setAmount] = useState('')
  const amountValue = useRef(null)

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, amount: any) => {
      if (amountValue.current !== amount) {
        amountValue.current = amount
        setAmount(amount)
      }
    },

    hide: async (animate = true) => {
      setAmount('')
    },

  }))

  if (!amount) {
    return null
  }

  return (
    <View style={styles.Container} >
      <CustomImage source={images['image_bounty_chip']} style={styles.Image} />
      <CustomText style={styles.Text} numberOfLines={1}>{amount}</CustomText>
    </View>
  )
})
