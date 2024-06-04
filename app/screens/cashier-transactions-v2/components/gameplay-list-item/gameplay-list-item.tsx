import { CashierTransactionGameplayListItem, GameplayListItemHeader } from '@components'
import { TransactionType } from '@constants'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './gameplay-list-item.styles'

interface GameplayTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
}

export const GameplayListItem = React.memo((props: GameplayTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction } = props

  return (
    <>
      <GameplayListItemHeader transaction={transaction} />

      <CashierTransactionGameplayListItem
        transaction={transaction}
        containerStyle={styles.MarginTop}
      />

    </>
  )
})
