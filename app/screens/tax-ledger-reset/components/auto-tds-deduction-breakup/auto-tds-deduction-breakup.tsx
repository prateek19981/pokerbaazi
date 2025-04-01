import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from '../../tax-ledger-reset.styles'
import { addCommasToNumber } from '@utils'
import { NativeSyntheticEvent, TextLayoutEventData } from 'react-native'
import { DATE_FORMAT, formatDate } from '@utils'

export const AutoTdsDeductionBreakup = React.memo(({ data }: { data: { amountToBeDeducted; balanceToBeCarryforwardNt; lastFyBalanceSummary } }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const currentFy = formatDate(data?.date, DATE_FORMAT.YY)
  const { amountToBeDeducted, balanceToBeCarryforwardNt, lastFyBalanceSummary = {} } = data || {}

  const [netWinningsText, setNetWinningsText] = useState('Net Winnings (A+D)-(B+C+E)')

  const breakupData = [
    {
      title: 'Total Withdrawals (till date)',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.totalWithdrawals),
      type: 'A'
    },
    {
      title: 'Total Deposits (till date)',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.totalDeposits),
      type: 'B'
    },
    {
      title: `Opening Balance FY’${currentFy}`,
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.openingBalance),
      type: 'C'
    },
    {
      title: 'Current Balance',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.currentBalance),
      type: 'D'
    },
    {
      title: `Net Winnings Withdrawn in FY’${currentFy}`,
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.netWinningsWithdrawal),
      type: 'E'
    }
  ]

  const onTextLayoutNetWinnings = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    if (event.nativeEvent.lines.length > 1 && netWinningsText === 'Net Winnings (A+D)-(B+C+E)') {
      setNetWinningsText('Net Winnings\n(A+D)-(B+C+E)')
    }
  }

  const tdsDeductionDetails = () => (
    <CustomView style={styles.TdsDeductionDetailContainer}>
      <CustomView style={styles.TdsDeductionDetailItem}>
        <CustomText style={styles.TdsDeductionAmount}>{'₹'}{addCommasToNumber(amountToBeDeducted)}</CustomText>
        <CustomText style={styles.TdsDeductionText}>{'TDS deduction on 31st March'}</CustomText>
      </CustomView>
      <CustomView style={styles.Separator} />
      <CustomView style={styles.TdsDeductionDetailItem}>
        <CustomText style={styles.TdsCarriedForwardAmount}>{'₹'}{addCommasToNumber(balanceToBeCarryforwardNt)}</CustomText>
        <CustomText style={styles.TdsDeductionText}>{`Non- taxable balance carried in FY'${+currentFy + 1}`}</CustomText>
      </CustomView>
    </CustomView>
  )

  return (
    <CustomView style={styles.TdsBreakupContainer}>
      {tdsDeductionDetails()}
      <CustomView style={styles.WithdrawalTdsBreakupContainer}>
        {breakupData.map((item, index) => (
          <CustomView key={item.type} style={[styles.WithdrawalBreakupRow, index !== breakupData.length - 1 && styles.WithdrawalBreakupSeparator]}>
            <CustomView style={styles.RowWithFlex}>
              <CustomText style={styles.BreakupRowTitle}>{item.title}</CustomText>
              <CustomView style={styles.AmountTypeContainer}>
                <CustomText style={styles.AmountType}> {item.type} </CustomText>
              </CustomView>
            </CustomView>
            <CustomText style={styles.BreakupRowAmount}>{'        '}{item.value}</CustomText>
          </CustomView>
        ))}
        <CustomView style={styles.WithdrawalNetWinningsContainer}>
          <CustomView style={styles.RowWithFlex}>
            <CustomText style={styles.NetWinningsText} onTextLayout={onTextLayoutNetWinnings}>{netWinningsText}</CustomText>
            <CustomText style={styles.NetWinningsText}>{' ='}</CustomText>
          </CustomView>
          <CustomText style={styles.WithdrawalNetWinningsAmount}>{'    '}{'₹'}{addCommasToNumber(lastFyBalanceSummary.netWinnings)}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
