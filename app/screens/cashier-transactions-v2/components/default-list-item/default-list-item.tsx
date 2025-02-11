import { CashierTransactionListItem } from '@components'
import { TransactionType } from '@constants'
import React from 'react'

interface DefaultTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

export const DefaultListItem = React.memo((props: DefaultTransactionListItemProps) => {
  const { cashierTransactionListItemData, transaction } = props
  return (
    <>
      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
        subTypeKey={transaction.subTypeKey}
      />
    </>
  )
})
