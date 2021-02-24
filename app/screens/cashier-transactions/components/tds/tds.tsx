import * as React from 'react'
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native'

import { styles } from './tds.styles'
import { CardView, LoadProgress } from '../../../../components'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useCallback, useEffect, useState } from 'react'
import { convertNumberToCommasKLC } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'

const ITEM_HEIGHT = 103

export interface TdsScreenProps {
}

export const Tds: React.FunctionComponent<TdsScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)

  /* const {
    getSelectedTransactionType,
    setSelectedIndex,
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  const { transData, totalPages, isWalletTransactionLoading } = transactionSubTypeData */
  const {
    fetchTransactions,
    isWalletTransactionLoading,
    totalPages,
    transactions,
    tdsTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useEffect(() => {
    // if (isFocused && (!tdsTransactions || tdsTransactions.length === 0)) {
    resetData(WalletTransactionTabs.tds)
    fetchTransactions('TDS', WalletTransactionTabs.tds)
    // }
  }, [])

  const onRefresh = async () => {
    setIsRefreshing(true)
    await fetchTransactions('TDS', WalletTransactionTabs.tds)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={[styles.CardContainer, index === 0 && { marginTop: 7 }]}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, YYYY HH:mm:ss')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
          <View style={styles.Content}>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
            <Text style={styles.RightText}>Withdrawal
              Amount: {'\u20B9'}{convertNumberToCommasKLC(item.balance, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (totalPages > tdsTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions('TDS', WalletTransactionTabs.tds, 1)
      setIsRefreshingFromBottom(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      {isWalletTransactionLoading && !isRefreshing && !isRefreshingFromBottom && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId + item.date)}
        // keyExtractor={(item, index) => `${item.transId}${+Math.random()}`}
        data={tdsTransactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        onRefresh={onRefresh}
        getItemLayout={getItemLayout}
        refreshing={isRefreshing}
        ListEmptyComponent={!isWalletTransactionLoading ? (
          <View style={styles.NoDataContainer}><Text>No transaction to display</Text></View>) : null}
        ListFooterComponent={
          isRefreshingFromBottom && !isWalletTransactionLoading
            ? (
              <ActivityIndicator
                style={styles.ActivityIndicator}
                hidesWhenStopped={true}
                color={colors.palette.blue04}
                size="large"
              />)
            : null
        }
      />
    </View>
  )
})
