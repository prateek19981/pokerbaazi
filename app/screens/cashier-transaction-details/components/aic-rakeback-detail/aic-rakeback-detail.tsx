import { colors } from '@theme'
import React from 'react'
import { makeStyles } from './aic-rakeback-detail.style'
import { CashierTransactionListItem, CustomScrollView, CustomText, CustomView } from '@components'
import { TransactionId } from '../transaction-id'
import { addCommasToNumber } from '@utils'

export const AicRakebackDetail = (props) => {
  const styles = makeStyles(colors)

  const { transactionDetails, cashierTransactionListItemData, transaction, onReportIssues } = props
  const {aicRakebackDetails} = transactionDetails

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          subTypeKey={transactionDetails.subTypeKey}
        />
        <CustomView style={styles.CashbackContainer}>
          <CustomView style={styles.CashbackDetailsContainer}>
            <CustomView style={styles.CashbackRowContainer}>
              <CustomText style={styles.Title}>{`Rakeback at ${aicRakebackDetails.rakebackPercentage}%`}</CustomText>
              <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(aicRakebackDetails?.rakebackAmount) || 0}</CustomText>
            </CustomView>
            <CustomText ellipsizeMode="clip" numberOfLines={1} style={[styles.CashbackDashedSeparator, styles.MarginTop]}>
              ------------------------------------------------------------------------------------------------------------------------------
            </CustomText>
            <CustomView style={[styles.CashbackRowContainer, styles.MarginTop]}>
              <CustomText style={styles.Title}>Powerup Rakeback</CustomText>
              <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(aicRakebackDetails?.powerupRakeback) || 0}</CustomText>
            </CustomView>
            <CustomView style={styles.NetCashbackSeparator} />
            <CustomView style={styles.CashbackRowContainer}>
              <CustomText style={styles.NetTitle}>Rakeback received</CustomText>
              <CustomText style={styles.NetValue}>
                ₹
                {addCommasToNumber(
                  +(aicRakebackDetails?.totalRakeback)?.toFixed(2)
                ) || 0}
              </CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
