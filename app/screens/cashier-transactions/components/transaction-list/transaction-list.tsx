import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { GenericErrorLottie, LoadProgress } from '@components'
import { useStores } from '@models'
import { TransactionType } from '@constants'
import { translate } from '@translate'
import { images } from '@utils'
import { useTheme } from '@theme'

import { TransactionListItem } from '../transaction-list-item/transaction-list-item'
import { makeStyles } from './transaction-list.styles'

export interface TransactionListProps{
  transactionType: TransactionType
  onRevert?: FunctionType
  shouldFetchLastTransaction: boolean
}

const ITEM_HEIGHT = 103

const getItemLayout = (data, index) => {
  return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
}

export const TransactionList: React.FunctionComponent<TransactionListProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { lastWithdrawTxnId } = store.WithDrawStore

  const { transactionType, onRevert, shouldFetchLastTransaction } = props

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { totalPages, transactions } = store.WalletTransactionStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.WalletTransactionStore.fetchTransactions(transactionType, 0)

      if (transactionType === 'WITHDRAWALS' && shouldFetchLastTransaction) {
        const result = lastWithdrawTxnId ? await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId) : {}
        const paymentStatus = result?.paymentStatus
        store.WithDrawStore.toggleShowCashierRafModal(paymentStatus === 'success')
      }

      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await store.WalletTransactionStore.fetchTransactions(transactionType, 0)
    setIsRefreshing(false)
  }

  const renderItem = useRef(({ item }) => {
    return (
      <TransactionListItem
        transaction={item}
        transactionType={transactionType}
        onRevertPress={onRevert}
      />
    )
  }).current

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[transactionType] > transactions[transactionType].length) {
      setIsRefreshingFromBottom(true)
      await store.WalletTransactionStore.fetchTransactions(transactionType, 1)
      setIsRefreshingFromBottom(false)
    }
  }

  const ListEmptyComponent = () => (
    <View style={styles.EmptyViewContainer}>
      <GenericErrorLottie
        detail={translate(`emptyStateMessages.noTransactionsAvailable`)}
        lottieSource={images['image_no_results']}
        isLottie={false}
        isImage={true}
      />
    </View>
  )

  const ListFooterComponent = () => (
    isRefreshingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={isDark ? colors.palette.white : colors.palette.blue04}
        size='large'
      />
    ) : null
  )

  return useMemo(() => {
    return (
      <View style={styles.Container}>
        <FlatList
          keyExtractor={(item) => `${item.transId}-${item.subType}`}
          data={transactions[transactionType]}
          renderItem={renderItem}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.7}
          getItemLayout={getItemLayout}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          ListEmptyComponent={isLoading ? null : ListEmptyComponent}
          ListFooterComponent={ListFooterComponent}
        />

        {isLoading ? <LoadProgress visible={true} containerStyle={styles.LoaderContainer} /> : null}

      </View>
    )
  }, [transactions[transactionType], isRefreshing, isRefreshingFromBottom, isLoading, isDark])
})
