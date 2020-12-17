import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList } from 'react-native'
import { styles } from './withdrawals.styles'
import { CardView, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
// import ScissorIcon from './scissor.svg'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'

const ScreenID = 'WithdrawalsMyTransaction'

export interface WithdrawalsScreenProps {}

export const Withdrawals: React.FunctionComponent<WithdrawalsScreenProps> = observer(props => {
  const rootStore = useStores()
  const isFocused = useIsFocused()
  const [revertTransId, setRevertTransId] = useState('')
  const [isRefreshing, setIsRefreshing] = useState(false)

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
    isRevertSuccessful,
    revertTransaction,
    resetData
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WithDrawStore)
  useToaster(ScreenID, rootStore.WalletTransactionStore)
  /* useEffect(() => {
    updateSelectedIndex(ScreenID, 0)
  }, []) */

  useEffect(() => {
    if (isRevertSuccessful) {
      fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    }
  }, [isRevertSuccessful])

  useEffect(() => {
    if (isFocused) {
      resetData()
      getProfileDetails('PersonalInfo', ['personal_info'])
      fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    }
  }, [isFocused])

  const onRefresh = async () => {
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    setIsRefreshing(false)
  }

  const otpRequest = () => {
    requestOtp(ScreenID)
  }

  const onRevert = (transId) => {
    setRevertTransId(transId)
    otpRequest()
  }

  const onOTPSubmit = (otp) => {
    toggleOTPDialog(false)
    revertTransaction(ScreenID, revertTransId, 'cash', otp)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = item.status === 'Pending' ? 'yellow00' : item.status === 'Success' ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{item.date}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ flex: 1 }}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
          </View>
          {item.status === 'Pending' && <InfoButton onPress={() => { onRevert(item.transId) }} label={'Revert'} />}
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = () => {
    if (totalPages > transactions.length) {
      fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal, 50)
    }
  }

  return (
    <View style={styles.Container}>
      {/* <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/> */}
      {isWalletTransactionLoading && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={isWalletTransactionLoading} />
        </View>
      )}
      {(sendingOTP) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <FlatList
        keyExtractor={(item) => (item.transId + item.date)}
        data={transactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        ListEmptyComponent={!isWalletTransactionLoading && <View><Text>No transaction to display</Text></View>}
      />
      <OtpModal
        enabled={isOTPDialogOpen}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => { toggleOTPDialog(false) }}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
