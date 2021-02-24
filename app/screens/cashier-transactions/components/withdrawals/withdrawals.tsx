import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList, ActivityIndicator } from 'react-native'
import { styles } from './withdrawals.styles'
import { CardView, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
// import ScissorIcon from './scissor.svg'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'

const ScreenID = 'WithdrawalsMyTransaction'

const ITEM_HEIGHT = 106

export interface WithdrawalsScreenProps {
  onRevert: (arg) => void
}

export const Withdrawals: React.FunctionComponent<WithdrawalsScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [revertTransId, setRevertTransId] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)

  /* const {
    getSelectedTransactionType,
    setSelectedIndex,
    updateSelectedIndex,
    selectedIndex
  } = rootStore.WalletTransactionStore
  const transactionTypeData = getSelectedTransactionType()
  const transactionSubTypeData = transactionTypeData.getSelectedSubTransactionType()
  const { transData, totalPages, isWalletTransactionLoading, revertTransaction, isRevertSuccessful } = transactionSubTypeData */
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const {
    isOTPDialogOpen,
    requestOtp,
    sendingOTP,
    toggleOTPDialog,
    showDialog,
    toggleWithdrawDoneStatus,
    isPostWithdrawAmoutLoading,
    isWithdrawAmoutLoading,
    otpError,
  } = rootStore.WithDrawStore

  const {
    fetchTransactions,
    isWalletTransactionLoading,
    totalPages,
    transactions,
    withdrawalTransactions,
    isRevertSuccessful,
    revertTransaction,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WithDrawStore)
  useToaster(ScreenID, rootStore.WalletTransactionStore)

  useEffect(() => {
    if (isRevertSuccessful && isFocused) {
      fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    }
  }, [isRevertSuccessful])

  useEffect(() => {
    // if (isFocused && (!withdrawalTransactions || withdrawalTransactions.length === 0)) {
    resetData(WalletTransactionTabs.withdrawal)
    getProfileDetails('PersonalInfo', ['personal_info'])
    fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    // }
  }, [])

  const onRefresh = async () => {
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal, 1)
    setIsRefreshing(false)
  }

  /* const otpRequest = () => {
    requestOtp(ScreenID)
  }

  const onRevert = (transId) => {
    setRevertTransId(transId)
    otpRequest()
  }

  const onOTPSubmit = (otp) => {
    toggleOTPDialog(ScreenID, false)
    revertTransaction(ScreenID, revertTransId, 'cash', otp)
  } */

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, YYYY HH:mm:ss')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
          </View>
          {item.status === 'Pending' &&
          <InfoButton onPress={() => { props.onRevert(item.transId) }} label={'Revert'} />}
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (totalPages > withdrawalTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal, 1)
      setIsRefreshingFromBottom(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      {/* <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/> */}
      {isWalletTransactionLoading && !isRefreshing && !isRefreshingFromBottom && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      {(sendingOTP) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId + item.date)}
        data={withdrawalTransactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        getItemLayout={getItemLayout}
        onRefresh={onRefresh}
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
