import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomFastText } from '@components'
import { styles } from './total-pot.styles'
import { useStores } from '@models'
import { Pressable } from 'react-native'

export interface TotalPotRef {
  updateTotalPotAmount: (amount: string) => void
  reset: () => void
}

export interface TotalPotProps {
  ref: Ref<TotalPotRef>
}

const InitialBankData = {
  bankAmount: '',
  isBB: false
}

const TotalPotComponent = forwardRef((props: TotalPotProps, ref: Ref<TotalPotRef>) => {

  const store = useStores()

  const [bank, setBank] = useState(InitialBankData)
  const bankRef = useRef(InitialBankData)

  const updateTotalPotAmount = useRef((amount: string) => {
    const isBB = String(amount).includes('BB')
    const bankAmount = String(amount).replace('BB', '')
    if (bankRef.current.bankAmount !== bankAmount || bankRef.current.isBB !== isBB) {
      setBank({ bankAmount, isBB })
      bankRef.current = { bankAmount, isBB }
    }
  }).current

  const reset = useRef(() => {
    updateTotalPotAmount('')
  }).current

  useImperativeHandle(ref, () => ({ updateTotalPotAmount, reset }))

  if (!bank.bankAmount) {
    return null
  }

  return (
    <Pressable key={'total-pot-amount'} style={styles.TotalPotContainer} onPress={store.PokerTables.formatBalance}>
      <CustomFastText style={styles.Pot}>Pot</CustomFastText>
      <CustomFastText style={styles.TotalPot}>
        {bank.bankAmount}
        {bank.isBB ? <CustomFastText style={[styles.TotalPot, styles.AmountBB]}>BB</CustomFastText> : null}
      </CustomFastText>
    </Pressable>
  )
})

export const TotalPot = memo(TotalPotComponent)
