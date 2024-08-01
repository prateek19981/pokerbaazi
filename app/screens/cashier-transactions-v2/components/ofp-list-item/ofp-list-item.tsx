import { CashierTransactionListItem, CustomImage, CustomText, CustomView } from '@components'
import { TransactionType } from '@constants'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './ofp-list-item.styles'

import { getImage } from '@assets'

interface OfpTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

export const OfpListItem = React.memo((props: OfpTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, cashierTransactionListItemData } = props

  return (
    <>
      <CustomView>
        <CustomView style={styles.OfcDetailsContainer}>
          <CustomView style={styles.StakeContainer}>
            <CustomText style={styles.OfcRewardsStakeText}>{'OFP'}</CustomText>
          </CustomView>
          <CustomView style={styles.blindsContainer}>
            <CustomImage source={getImage('blinds_icon')} style={styles.OfcBlindsIcon} />
            <CustomText style={styles.OfcBlindsText}>{`${transaction.category} (${transaction.ofcBlinds})`}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.DashContainer}>
          {Array(50)
            .fill(0)
            .map((_, i) => (
              <CustomView key={`dash-${i}`} style={styles.Dash} />
            ))}
        </CustomView>
      </CustomView>

      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
      />
    </>
  )
})
