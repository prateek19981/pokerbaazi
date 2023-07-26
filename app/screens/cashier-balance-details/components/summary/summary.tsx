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
  const { winnings, nonTaxableWithdrawalAmount, isWithdrawableBalanceLoading } = rootStore.LockedAmountStore

  return (
    <View style={styles.Container}>
      {isWithdrawableBalanceLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <View>
          <CustomText style={styles.SubHeadingText}>{'This is the amount that you can withdraw from your PokerBaazi wallet to your bank account.'}</CustomText>
          <Field title={'Winnings'} amount={+winnings} />
          <View style={styles.SeparatorStyle} />
          <Field title={'TDS Exempted Limit'} amount={+nonTaxableWithdrawalAmount} />
        </View>
      )}
    </View>
  )
})
