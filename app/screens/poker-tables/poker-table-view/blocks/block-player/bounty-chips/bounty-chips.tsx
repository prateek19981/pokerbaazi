import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react'
import { images } from '@utils'
import { styles } from './bounty-chips.styles'
import { CustomFastText, CustomImage } from '@components'
import { View } from 'react-native'

export interface BountyChipsRef {
  show: (amount: any) => void
  hide: () => void
}

export interface BountyChipsProps {
  ref?: Ref<BountyChipsRef>
}

export const BountyChips: React.FunctionComponent<BountyChipsProps> = forwardRef((props: BountyChipsProps, ref: Ref<BountyChipsRef>) => {

  const [amount, setAmount] = useState('')

  useImperativeHandle(ref, () => ({

    show: setAmount,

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
