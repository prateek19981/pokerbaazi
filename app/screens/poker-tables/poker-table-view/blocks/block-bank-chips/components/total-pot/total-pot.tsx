import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomFastText } from '@components'
import { styles } from './total-pot.styles'
import { useStores } from '@models'
import { Pressable, View } from 'react-native'

export interface TotalPotRef {
  updateTotalPotAmount: (amount: string, splashAmount: string) => void
  reset: () => void
}

export interface TotalPotProps {
  ref: Ref<TotalPotRef>
}

const InitialBankData = {
  bankAmount: '',
  splashPotAmount: '',
  isBB: false
}

const SplashPotPlus = memo(() => (
  <View style={styles.SplashPotPlusContainer}>
    <CustomFastText style={styles.SplashPotPlusText}>+</CustomFastText>
  </View>
))

const TotalPotComponent = forwardRef((_: TotalPotProps, ref: Ref<TotalPotRef>) => {

  const store = useStores()

  const [bank, setBank] = useState(InitialBankData)

  const updateTotalPotAmount = useRef((amount: string, splashAmount: string) => {
    const isBB = String(amount).includes('BB')
    const bankAmount = String(amount).replace('BB', '')
    const splashPotAmount = String(splashAmount).replace('BB', '')
    setBank({ bankAmount, splashPotAmount, isBB })
  }).current

  const reset = useRef(() => {
    updateTotalPotAmount('', '')
  }).current

  useImperativeHandle(ref, () => ({ updateTotalPotAmount, reset }))

  if (!bank.bankAmount || bank.bankAmount === '0') {
    return null
  }

  return (
    <Pressable style={styles.CombinedPotContainer} onPress={store.PokerTables.formatBalance}>
      <View key={'total-pot-amount'} style={styles.TotalPotContainer}>
        <CustomFastText style={styles.Pot}>Pot</CustomFastText>
        <CustomFastText style={styles.TotalPot}>
          {bank.bankAmount}
          {bank.isBB ? <CustomFastText style={[styles.TotalPot, styles.AmountBB]}>BB</CustomFastText> : null}
        </CustomFastText>
      </View>
      {(bank.splashPotAmount && bank.splashPotAmount !== '0')
        ? (
          <View style={styles.SplashPotParentContainer}>
            <SplashPotPlus />
            <View key={'splash-pot-amount'} style={[styles.TotalPotContainer, styles.SplashPotContainer]}>
              <CustomFastText style={[styles.Pot, styles.SplashPot]}>Splash</CustomFastText>
              <CustomFastText style={styles.TotalPot}>
                {bank.splashPotAmount}
                {bank.isBB ? <CustomFastText style={[styles.TotalPot, styles.AmountBB]}>BB</CustomFastText> : null}
              </CustomFastText>
            </View>
          </View>
        )
        : null
      }
    </Pressable>
  )
})

export const TotalPot = memo(TotalPotComponent)
