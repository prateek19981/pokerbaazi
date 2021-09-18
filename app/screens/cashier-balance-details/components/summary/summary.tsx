import React, { FunctionComponent } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, LoadProgress } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'

import { styles } from './summary.styles'

interface FieldProps {
  title: string
  description?: string
  amount: number
}

const Field = (props: FieldProps) => {
  const { title, description, amount } = props
  return (
    <View style={styles.FieldRow}>
      <View>
        <Text style={styles.TitleText}>{title}</Text>
        {description && <Text style={styles.DescriptionText}>{description}</Text>}
      </View>
      <Text style={styles.AmountText}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
    </View>
  )
}

export const Summary: FunctionComponent = observer(() => {
  const rootStore = useStores()
  const { depositAmount, winnings, lockedAmount, withdrawableBalance, nonTaxableWithdrawalAmount, isWithdrawableBalanceLoading } = rootStore.LockedAmountStore

  return (
    <>
      {isWithdrawableBalanceLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <CardView style={styles.Container}>
          <Field title={'Deposit Balance'} amount={+depositAmount} />
          <Field title={'Win Balance'} amount={+winnings} />
          <Field title={'Locked Amount'} amount={+lockedAmount} />
          <Field title={'Withdrawable'} description={'(Deposit + Win - Locked)'} amount={+withdrawableBalance} />
          <Field title={'Non taxable withdrawal allowed'} amount={+nonTaxableWithdrawalAmount} />
        </CardView>
      )}
    </>
  )
})
