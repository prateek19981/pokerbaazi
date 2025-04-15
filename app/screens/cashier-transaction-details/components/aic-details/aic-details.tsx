import { CashierTransactionListItem, CustomScrollView, CustomText, CustomView } from '@components'
import React from 'react'
import { TransactionId } from '../transaction-id'
import { makeStyles } from './aic-details.style'
import { useTheme } from '@theme'
import { DATE_FORMAT, getFormattedDate } from '@services'

export const AicDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { transactionDetails } = props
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
          customImage={'image_aic_logo'}
        />
        {transactionDetails.paymentMethod !== 'NA' && (
          <CustomView style={styles.BankDetailsContainer}>
            <CustomText style={styles.BankDetailsSubText}>
              {'Paid from '}
              <CustomText style={styles.FontMedium}>{transactionDetails.paidMode}</CustomText>
            </CustomText>
          </CustomView>
        )}
        <CustomView style={styles.InfoContainer}>
          <CustomText style={styles.InfoText}>{`Validity: ${transactionDetails?.packageName}`}</CustomText>
          <CustomText style={styles.InfoText}>{getFormattedDate(transactionDetails?.packageEndDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
        </CustomView>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
