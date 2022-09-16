import React, { FunctionComponent } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomText, LoadProgress } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './summary.styles'

interface FieldProps {
  title: string
  description?: string
  amount: number
}

const Field = (props: FieldProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { title, description, amount } = props
  return (
    <View style={styles.FieldRow}>
      <View>
        <CustomText style={styles.TitleText}>{title}</CustomText>
        {description && <CustomText style={styles.DescriptionText}>{description}</CustomText>}
      </View>
      <CustomText style={styles.AmountText}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
    </View>
  )
}

export const Summary: FunctionComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()
  const { depositAmount, winnings, lockedAmount, withdrawableBalance, nonTaxableWithdrawalAmount, isWithdrawableBalanceLoading } = rootStore.LockedAmountStore

  return (
    <View style={styles.Container}>
      {isWithdrawableBalanceLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <CardView style={styles.CardViewContainer}>
          <Field title={'Deposit Balance'} amount={+depositAmount} />
          <Field title={'Win Balance'} amount={+winnings} />
          <Field title={'Locked Amount'} amount={+lockedAmount} />
          <Field title={'Withdrawable'} description={'(Deposit + Win - Locked)'} amount={+withdrawableBalance} />
          <Field title={'Non taxable withdrawal allowed'} amount={+nonTaxableWithdrawalAmount} />
        </CardView>
      )}
    </View>
  )
})
