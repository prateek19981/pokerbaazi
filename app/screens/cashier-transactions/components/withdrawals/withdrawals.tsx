import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, CustomImage, GenericErrorLottie, CustomButton, LoadProgress } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { DIALOG_STATE } from '@constants'
import { config } from '@config'

import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import { styles } from './withdrawals.styles'

const screenId = 'WithdrawalsMyTransaction'
const ITEM_HEIGHT = 106

export interface WithdrawalsScreenProps {
  onRevert: (arg) => void
}

export const Withdrawals: React.FunctionComponent<WithdrawalsScreenProps> = observer(props => {
  const store = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { totalPages, withdrawalTransactions } = store.WalletTransactionStore
  const { showDialog } = store.ToasterStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.UserStore.getProfileDetails('PersonalInfo', ['personal_info'])
      await store.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.withdrawal)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await store.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.withdrawal)
    setIsRefreshing(false)
  }

  const onPendingPress = () => {
    showDialog({
      id: screenId,
      status: DIALOG_STATE.REQUESTED,
      header: 'accountApi.fraudWithdrawHeader',
      message: translate('accountApi.fraudWithdrawMessage').replace("__SUPPORT_MAIL__", config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText
    })
  }

  const renderItem = useCallback(({ item }) => {
    const isPending = item.status.toLowerCase() === 'pending'
    const statusColor = (isPending || item.status.toLowerCase() === 'initiated') ? 'orange' : (item.status.toLowerCase() === 'success' || item.status.toLowerCase() === 'approved' || item.status.toLowerCase() === 'credited') ? 'green0F' : 'redC5'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('MMM D, yyyy hh:mmA')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View>
            <Text style={styles.LeftTextType}>{item.subType}</Text>
            <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} disabled={!(isPending && item.isFraud)} style={styles.StatusContainer} onPress={onPendingPress}>
              <View style={[styles.LeftTextStatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
                <Text style={styles.LeftTextStatus}>{item.status}</Text>
              </View>
              {(isPending && item.isFraud) && <CustomImage style={styles.InfoIcon} source={images['image_info']} />}
            </TouchableOpacity>
          </View>
          {(isPending && !item.isFraud) &&
          <CustomButton onPress={() => { props.onRevert(item.transId) }} label={'Revert'} />}
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[screenId] > withdrawalTransactions.length) {
      setIsRefreshingFromBottom(true)
      await store.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.withdrawal, 1)
      setIsRefreshingFromBottom(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noTransactionsAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  const listFooterComponent = () => (
    isRefreshingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.blue04}
        size="large"
      />)
      : null
  )

  return (
    <View style={styles.Container}>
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
        ListFooterComponent={listFooterComponent}
      />
      }
    </View>
  )
})
