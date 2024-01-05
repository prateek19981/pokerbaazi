import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated from 'react-native-reanimated'
import { images } from '@utils'
import { styles } from './bounty-chips.styles'
import { DURATION_TYPE } from '../../../poker-table-view.config'
import { CustomFastText, CustomImage } from '@components'
import { View } from 'react-native'

export interface BountyChipsRef {
  show: (amount: any) => void
  hide: () => void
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

    show: (amount: any) => {
      if (amountValue.current !== amount) {
        amountValue.current = amount
        setAmount(amount)
      }
    },

    hide: () => {
      setAmount('')
    },

  }))

  if (!amount) {
    return null
  }

  return (
    <View style={styles.Container} >
      <CustomImage source={images['image_bounty_chip']} style={styles.Image} />
      <CustomFastText style={styles.Text} numberOfLines={1}>{amount}</CustomFastText>
    </View>
  )
})
