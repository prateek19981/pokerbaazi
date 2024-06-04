import { getImage } from '@assets'
import { CashierTransactionListItem, CustomImage, CustomScrollView, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './ofc-reward-details.styles'
import { addCommasToNumber } from '@baazi-games/js-common-utils'
import { TransactionId } from '../transaction-id'

export const OfcRewardDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cashierTransactionListItemData, transactionDetails, transaction, onReportIssues } = props

  const { ofcCoins, cashbackPercentage, category, ofcBlinds } = transactionDetails || {}

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <CustomView>
          <CashierTransactionListItem
            title={cashierTransactionListItemData.title}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            amountSubText={cashierTransactionListItemData.amountSubText}
            amountType={cashierTransactionListItemData.amountType}
          />
          <CustomView style={styles.OfcDetailsRow1}>
            <CustomView style={styles.CoinsUsedContainer}>
              <CustomImage source={getImage('coin_balance')} style={styles.CoinsIcon} />
              <CustomView>
                <CustomText style={styles.CoinsValue}>{addCommasToNumber(ofcCoins)}</CustomText>
                <CustomText style={styles.CoinsText}>{'Coin used'}</CustomText>
              </CustomView>
            </CustomView>
            <CustomView style={styles.FirstRowGap} />
            <CustomView style={styles.CashbackContainer}>
              <CustomImage source={getImage('money_double')} style={styles.CoinsIcon} />
              <CustomView>
                <CustomText style={styles.CoinsValue}>
                  {cashbackPercentage}
                  {'%'}
                </CustomText>
                <CustomText style={styles.CoinsText}>{'Cashback'}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.StakesContainer}>
            <CustomImage source={getImage('blinds_icon')} style={styles.CoinsIcon} />
            <CustomView>
              <CustomText style={styles.CoinsValue}>
                {`${category} `}
                <CustomText style={styles.FontRegular}>{`(${ofcBlinds})`}</CustomText>
              </CustomText>
              <CustomText style={styles.CoinsText}>{'Stakes'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.Separator} />
        </CustomView>

        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
    </CustomView>
  )
}
