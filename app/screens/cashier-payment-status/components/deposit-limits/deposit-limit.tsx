import { CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React from 'react'
import LimitBreakup from '../limit-breakup/limit-breakup'
import { makeStyles } from './deposit-limit.styles'

export const DepositLimit = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { paymentStatusInfo } = store.PaymentStore
  const { depositLimits }: any = paymentStatusInfo || {}
  if (!depositLimits.length) return

  return (
    <CustomView style={styles.Container}>
      <CustomText style={styles.TitleText}>{'Deposit Limits'}</CustomText>
      <LimitBreakup depositLimits={depositLimits} />
    </CustomView>
  )
}
