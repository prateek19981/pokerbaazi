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
import ArrowDown from '../../assets/status-arrow-down.svg'
import ArrowUp from '../../assets/status-arrow-up.svg'
import { types } from 'mobx-state-tree'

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
  const [showStatusDetails, setShowStatusDetails] = useState('')
  const {
    totalPages,
    withdrawalTransactions,
  } = store.WalletTransactionStore
  const {
    lastWithdrawTxnId,
    toggleShowCashierRAFPopUp,
    showCashierRAFPopup,
  } = store.WithDrawStore
  const { showDialog } = store.ToasterStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.UserStore.getProfileDetails('PersonalInfo', ['personal_info'])
      await store.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.withdrawal)
      const paymentStatus = lastWithdrawTxnId ? await store.PaymentStore.getWithdrawPaymentStatus(screenId, lastWithdrawTxnId) : ''
      paymentStatus && paymentStatus === 'success' ? toggleShowCashierRAFPopUp(true) : toggleShowCashierRAFPopUp(false)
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
      message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText,
    })
  }
  const toggleDetailsStatus = (transId) => {
    showStatusDetails === transId ? setShowStatusDetails('') : setShowStatusDetails(transId)
  }
  const renderStatusDetailsView = (status) => {
    return (
      <View style={styles.DetailsView}>
        <View style={styles.ArrowView}>
          <View style={styles.TopOuterCircle}>
            <View style={styles.TopInnerCircle} />
          </View>
          {status !== 'Rejected' && (
            <View>
              <View style={styles.DashLine} />
              <View style={styles.BottomOuterCircle}>
                <View style={styles.BottomInnerCircle} />
              </View>
            </View>
          )
          }
        </View>
        {status === 'Pending' && (
          <View style={styles.DetailsTextContainer}>
            <Text style={styles.DetailsText1}>Internal Verification Pending</Text>
            <Text style={styles.DetailsText2}>Withdrawal subject to internal checks</Text>
            <View style={styles.DetailsText3View}>
              <Text style={styles.DetailsText3}>Estimated Resolution Time</Text>
              <Text style={styles.DetailsText4}>72 Hours</Text>
            </View>
          </View>)
        }
        {status === 'Failed' && (
          <View style={styles.DetailsTextContainer}>
            <Text style={styles.DetailsText1}>Third Party Error</Text>
            <Text style={styles.DetailsText2}>The system will try to process withdrawal again</Text>
            <View style={styles.DetailsText3View}>
              <Text style={styles.DetailsText3}>Estimated Resolution Time</Text>
              <Text style={styles.DetailsText4}>Next Calendar Day</Text>
            </View>
          </View>)
        }
        {(status === 'Initiated' || status === 'In-Process') && (
          <View style={styles.DetailsTextContainer}>
            <Text style={styles.DetailsText1}>Gateway Response Awaited</Text>
            <Text style={styles.DetailsText2}>Withdrawal process may be stuck at gateway or bank</Text>
            <View style={styles.DetailsText3View}>
              <Text style={styles.DetailsText3}>Estimated Resolution Time</Text>
              <Text style={styles.DetailsText4}>Next Banking Day</Text>
            </View>
          </View>)
        }
        {status === 'Rejected' && (
          <View style={styles.DetailsTextContainer}>
            <Text style={styles.DetailsText1}>Withdrawal Request Rejected</Text>
            <Text style={styles.DetailsText2}>The amount is still in your wallet</Text>
          </View>)
        }
      </View>
    )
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
            <View style={styles.LeftTextRow}>
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                disabled={!(isPending && item.isFraud)}
                style={styles.StatusContainer}
                onPress={onPendingPress}>
                <View style={[styles.LeftTextStatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
                  <Text style={styles.LeftTextStatus}>{item.status}</Text>
                </View>
              </TouchableOpacity>
              {(item.isFraud && (item.status.toLowerCase() !== 'approved')) && (
                <TouchableOpacity style={styles.ViewStatusButton} onPress={() => toggleDetailsStatus(item.transId)}>
                  <Text style={styles.ViewStatusText}>View Status</Text>
                  {(showStatusDetails === item.transId) ? (<ArrowUp />) : (<ArrowDown />)}
                </TouchableOpacity>
              )}
            </View>
          </View>
          {(isPending && !item.isFraud) &&
            <CustomButton onPress={() => { props.onRevert(item.transId) }} label={'Revert'} />}
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>

        </View>
        {item.isFraud && (showStatusDetails === item.transId) && (
          renderStatusDetailsView(item.status)
        )}
      </CardView>
    )
  }, [showStatusDetails])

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
          size='large'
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
        keyExtractor= {(item) => item.transId}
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
