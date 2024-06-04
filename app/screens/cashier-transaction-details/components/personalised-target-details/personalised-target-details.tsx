import { CardView, CashierTransactionListItem, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './personalised-target-details.styles'
import { TransactionId } from '../transaction-id'

export const PersonalisedTargetDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, cashierTransactionListItemData, transaction, onReportIssues, navigateToPersonalisedTarget } = props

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
        </>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>

      {transactionDetails.targetId && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToPersonalisedTarget}>
              <CustomText style={styles.RepeatText}>{'View Target'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}
    </CustomView>
  )
}
