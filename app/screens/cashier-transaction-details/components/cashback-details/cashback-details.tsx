import { CashierTransactionListItem, CustomScrollView, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { addCommasToNumber } from '@utils'
import React from 'react'
import { makeStyles } from './cashback-details.styles'
import { TransactionId } from '../transaction-id'

export const CashbackDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, cashierTransactionListItemData, transaction, onReportIssues } = props
  const { userName, bonusPercentage, rafType } = transactionDetails

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <>
          <CashierTransactionListItem
            title={cashierTransactionListItemData.title}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            amountSubText={cashierTransactionListItemData.amountSubText}
            amountType={cashierTransactionListItemData.amountType}
          />
          {rafType ? <>
              <CustomView style={[styles.BonusRewardDetailsContainer, styles.BonusRewardDetails]}>
              <CustomText style={styles.RAFDetails}>{rafType === 'weekly' ? `Cashback received at __BONUS_PERCENTAGE__% reward criteria from @__USER_NAME__ last week's gameplay`.replace('__BONUS_PERCENTAGE__', bonusPercentage).replace('__USER_NAME__', userName) : 'Cashback received at __BONUS_PERCENTAGE__% reward criteria'.replace('__BONUS_PERCENTAGE__', bonusPercentage)}</CustomText>
              </CustomView>
              <CustomView style={styles.Separator} />
            </>
          :
            <CustomView style={styles.CashbackContainer}>
              <CustomView style={styles.CoinsMadeContainer}>
                <CustomText style={styles.CoinsMadeTitle}>Coins Made</CustomText>
                <CustomText style={styles.CoinsMadeValue}>₹{addCommasToNumber(transactionDetails.coinsMade) || 0}</CustomText>
              </CustomView>
              <CustomView style={styles.CashbackDetailsContainer}>
                <CustomView style={styles.CashbackRowContainer}>
                  <CustomText style={styles.Title}>Cashback Generated</CustomText>
                  <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.cashBack) || 0}</CustomText>
                </CustomView>
                <CustomView style={styles.CashbackSeparator} />
                <CustomView style={styles.CashbackRowContainer}>
                  <CustomText style={styles.Title}>Leaderboard Winnings</CustomText>
                  <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.lbWinnings) || 0}</CustomText>
                </CustomView>
                <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.CashbackDashedSeparator, styles.MarginTop]}>
                  ------------------------------------------------------------------------------------------------------------------------------
                </CustomText>
                <CustomView style={[styles.CashbackRowContainer, styles.MarginTop]}>
                  <CustomText style={styles.Title}>Adjusted Cashback</CustomText>
                  <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transactionDetails.adjustedCashBack) || 0}</CustomText>
                </CustomView>
                <CustomView style={styles.NetCashbackSeparator} />
                <CustomView style={styles.CashbackRowContainer}>
                  <CustomText style={styles.NetTitle}>Cashback received</CustomText>
                  <CustomText style={styles.NetValue}>
                    ₹
                    {addCommasToNumber(
                      +(transactionDetails.cashBack - transactionDetails.lbWinnings - transactionDetails.adjustedCashBack).toFixed(2),
                    ) || 0}
                  </CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
          }
        </>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
