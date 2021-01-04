import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList } from 'react-native'
import { styles } from './deposits.styles'
import { CardView, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'

const ScreenID = 'DepositsMyTransaction'

export interface DepositsScreenProps {}

export const Deposits: React.FunctionComponent<DepositsScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [isRefreshing, setIsRefreshing] = useState(false)

  /* const {
    getSelectedTransactionType,
    setSelectedIndex,
    updateSelectedIndex,
    selectedIndex
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  // console.log('transactionTypeData: ', transactionTypeData)
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  // console.log('transactionSubTypeData: ', transactionSubTypeData)
  const { transData, totalPages, isWalletTransactionLoading, revertTransaction } = transactionSubTypeData */
  // console.log('transData :', transData)

  const {
    fetchTransactions,
    isWalletTransactionLoading,
    totalPages,
    transactions,
    depositTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    if (isFocused && (!depositTransactions || depositTransactions.length === 0)) {
      resetData(WalletTransactionTabs.deposit)
      fetchTransactions(ScreenID, WalletTransactionTabs.deposit)
    }
  }, [isFocused])

  const onRefresh = async () => {
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.deposit)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, YYYY h:mm:ss')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
          </View>
          {item.deposit_code && item.deposit_code !== '' &&
          <View style={styles.DepositCodeContainer}>
            <Icon size={14} name={'scissor-icon'} color={colors.palette.blue67} />
            <TouchableOpacity style={styles.DepositCodeButton}>
              <Text style={styles.DepositCodeButtonText}>Welcome 100</Text>
            </TouchableOpacity>
          </View>
          }
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = () => {
    if (totalPages > depositTransactions.length) {
      fetchTransactions(ScreenID, WalletTransactionTabs.deposit, 50)
      // transactionSubTypeData.fetchData('Real.setSelectedIndex', 'deposit', 50)
    }
  }

  return (
    <View style={styles.Container}>
      {/* <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/> */}
      {isWalletTransactionLoading && !isRefreshing && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId + item.date)}
        // keyExtractor={(item, index) => `${item.transId}${+Math.random()}`}
        data={depositTransactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        ListEmptyComponent={<View style={styles.NoDataContainer}><Text>No transaction to display</Text></View>}
      />
    </View>
  )
})
