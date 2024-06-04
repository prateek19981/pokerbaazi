import { CashierTransactionListItem, CustomScrollView, CustomView } from '@components'
import React from 'react'
import { TransactionId } from '../transaction-id'
import { makeStyles } from './default-transaction-details.styles'
import { useTheme } from '@theme'

export const DefaultTransactionDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cashierTransactionListItemData, transaction, onReportIssues } = props

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
      />
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
