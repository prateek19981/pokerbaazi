import { CashierTransactionListItem, GameplayListItemHeader } from '@components'
import { TransactionType, BONUS_REWARD_SUB_TYPES } from '@constants'
import React from 'react'
import { makeStyles } from './default-list-item.styles'

interface DefaultTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

export const DefaultListItem = React.memo((props: DefaultTransactionListItemProps) => {
  const { cashierTransactionListItemData, transaction } = props
  const styles = makeStyles()
  const isInstantSplash = transaction?.transType === BONUS_REWARD_SUB_TYPES.SPLASH_PAYOUT
  return (
    <>
      {isInstantSplash && <GameplayListItemHeader transaction={transaction} />}
      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
        subTypeKey={transaction.subTypeKey}
        detailContainerStyle={isInstantSplash ? styles.DetailContainerStyle : null}
      />
    </>
  )
})
