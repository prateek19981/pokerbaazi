import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { ActivityIndicator, FlatList, Text, View, TouchableOpacity } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import moment from 'moment'
import { styles } from './withdrawals.styles'
import { CardView, CustomImage, GenericErrorLottie, InfoButton, LoadProgress } from '@components'
import { colors } from '@theme'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import { translate } from '../../../../i18n'
import { DialogStateEnum } from '../../../../models/constants'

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
  const [isLoading, setIsLoading] = useState(true)

  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const { showDialog } = rootStore.WithDrawStore

  const {
    fetchTransactions,
    totalPages,
    withdrawalTransactions,
    isRevertSuccessful,
    revertTransaction,
    resetData,
  } = rootStore.WalletTransactionStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await getProfileDetails('PersonalInfo', ['personal_info'])
      await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.withdrawal)
    setIsRefreshing(false)
  }

  const onPendingPress = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.REQUESTED,
      'accountApi.fraudWithdrawHeader',
      'accountApi.fraudWithdrawMessage',
      null,
      null,
      styles.SupportMailText
    )
  }

  const renderItem = useCallback(({ item, index }) => {
    const isPending = item.status.toLowerCase() === 'pending'
    const statusColor = (isPending || item.status.toLowerCase() === 'initiated') ? 'orange' : (item.status.toLowerCase() === 'success' || item.status.toLowerCase() === 'approved' || item.status.toLowerCase() === 'credited') ? 'green0F' : 'redC5'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('MMM D, yyyy hh:mmA')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ }}>
            <Text style={styles.LeftTextType}>{item.subType}</Text>
            <TouchableOpacity activeOpacity={0.6} disabled={!(isPending && item.isFraud)} style={styles.StatusContainer} onPress={onPendingPress}>
              <View style={[styles.LeftTextStatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
                <Text style={styles.LeftTextStatus}>{item.status}</Text>
              </View>
              {(isPending && item.isFraud) && <CustomImage style={styles.InfoIcon} source={images['image_info']} />}
            </TouchableOpacity>
          </View>
          {(isPending && !item.isFraud) &&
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
