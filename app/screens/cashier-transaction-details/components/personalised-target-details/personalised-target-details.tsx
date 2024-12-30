import { CardView, CashierTransactionListItem, CustomImage, CustomScrollView, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './personalised-target-details.styles'
import { TransactionId } from '../transaction-id'
import { getImage } from '@assets'

export const PersonalisedTargetDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, cashierTransactionListItemData, transaction, onReportIssues, navigateToPersonalisedTarget } = props

  const { coinsUsed, coinsRemaining } = transactionDetails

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
        {!!coinsUsed && <CustomShadowedView style={styles.SmallCardView}>
          <CustomView style={styles.CoinDetailRow}>
            <CustomText style={styles.RowTitle}>{'Coins Used'}</CustomText>
            <CustomView style={styles.Flex1} />
            <CustomView style={styles.RowCenter}>
              <CustomImage source={getImage('image_pb_coin')} style={styles.CoinsIcon} resizeMode={'stretch'} />
              <CustomText style={styles.RowTitle}>{coinsUsed}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.CoinDetailRow}>
            <CustomText style={styles.RowSubTitle}>{cashierTransactionListItemData.time}</CustomText>
            <CustomView style={styles.Flex1} />
            <CustomView style={styles.RowCenter}>
              <CustomText style={styles.RowSubTitle}>{'Closing Balance: '}</CustomText>
              <CustomImage source={getImage('image_pb_coin')} style={styles.CoinsIcon} resizeMode={'stretch'} />
              <CustomText style={styles.RowSubTitleValue}>{coinsRemaining}</CustomText>
            </CustomView>
          </CustomView>
        </CustomShadowedView>}
        <CustomView style={styles.Separator} />
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>

      {transactionDetails.targetId && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomTouchableOpacity style={styles.RepeatButton} onPress={navigateToPersonalisedTarget}>
              <CustomText style={styles.RepeatText}>{'View Mission'}</CustomText>
            </CustomTouchableOpacity>
          }
        </CardView>
      )}
    </CustomView>
  )
}
