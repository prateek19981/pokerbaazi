import React from 'react'
import { CustomText, CustomView } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { makeStyles } from './daily-transaction-limit-progress.styles'
import { useTheme } from '@theme'

const DailyTransactionLimitProgress = ({
  dailyTransactionAmountLimitUsed,
  instantWithdrawalAvailableCount,
  dailyTransactionAmountLimit,
  perTransactionAmountLimit,
}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (
    !dailyTransactionAmountLimitUsed ||
    !instantWithdrawalAvailableCount ||
    dailyTransactionAmountLimit === perTransactionAmountLimit ||
    dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed <= 0
  ) {
    return null
  }

  return (
    <CustomView testID="cashier-withdraw-funds-daily-transaction-progress">
      <CustomView style={[styles.DailyLimitContainer, styles.CenteredRow]}>
        <CustomView style={styles.Flex1}>
          <CustomText style={styles.SectionHeading}>{'Instant withdrawal amount left for today'}</CustomText>
        </CustomView>
        <CustomText style={styles.SectionBoldText}>
          {'  '}₹{convertNumberToCommasKLC(dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed, false, true)} out of ₹
          {convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)}
        </CustomText>
      </CustomView>
    </CustomView>
  )
}

export default DailyTransactionLimitProgress
