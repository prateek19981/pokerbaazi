import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList, ActivityIndicator } from 'react-native'
import { styles } from './withdrawals.styles'
import { CardView, GenericErrorLottie, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { convertNumberToCommasKLC, images } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'
import { translate } from '../../../../i18n'

const ScreenID = 'WithdrawalsMyTransaction'
const noResultsImage = images['image_no_results']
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
  const [isLoading, setIsLoading] = useState(true)
  const [isRevertLoading, setIsRevertLoading] = useState(false)

  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const {
    sendingOTP,
  } = rootStore.WithDrawStore

  const {
    fetchTransactions,
    totalPages,
    withdrawalTransactions,
    isRevertSuccessful,
    revertTransaction,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WithDrawStore)
  useToaster(ScreenID, rootStore.WalletTransactionStore)

  useEffect(() => {
    (async () => {
      if (isRevertSuccessful && isFocused) {
        setIsRevertLoading(true)
        await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
        setIsRevertLoading(false)
      }
    })()
  }, [isRevertSuccessful])

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await getProfileDetails('PersonalInfo', ['personal_info'])
      await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
      setIsLoading(false)
    })()

    return () => {
      // resetData(WalletTransactionTabs.withdrawal, ScreenID)
    }

  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, HH:mm')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ }}>
            <Text style={styles.LeftTextType}>{item.subType}</Text>
            <View style={[styles.LeftTextStatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
              <Text style={styles.LeftTextStatus}>{item.status}</Text>
            </View>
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
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > withdrawalTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal, 1)
      setIsRefreshingFromBottom(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noDataAvailableGenericHeading`)}
      detail={translate(`emptyStateMessages.noDataAvailableGenericText`)}
      lottieSource={noResultsImage}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.Container}>
      {/* <FilterButtons filters={['Deposits', 'Withdrawals', 'All Transactions']} transactionTypeData={transactionTypeData}/> */}
      {(sendingOTP || isRevertLoading) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      )}
      {isLoading ? (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      ) : <FlatList
        keyExtractor={(item) => item.transId}
        data={withdrawalTransactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        getItemLayout={getItemLayout}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={
          isRefreshingFromBottom ? (
            <ActivityIndicator
              style={styles.ActivityIndicator}
              hidesWhenStopped={true}
              color={colors.palette.blue04}
              size="large"
            />)
            : null
        }
      />
      }
    </View>
  )
})
