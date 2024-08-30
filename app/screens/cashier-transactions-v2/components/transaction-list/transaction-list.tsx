import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Switch } from '@components'
import { useStores } from '@models'
import { TRANSACTIONS_FILTERS_DEFAULT_STATE, TRANSACTIONS_FILTER_TYPE, TransactionType, WITHDRAW_MESSAGES } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './transaction-list.styles'

import { Lotties, SVGS } from '@assets'
import { DATE_FORMAT, getFormattedDate, isSameDate } from '@baazi-games/js-common-utils'
import PaymentPolling from '../payment-polling/payment-polling'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import Animated from 'react-native-reanimated'
import { TransactionListShimmer } from '../transaction-list-loader'
import { TransactionListItem } from '../transaction-list-item'

export interface TransactionListProps{
  transactionType: TransactionType
  onRevert?: () => void
  shouldFetchLastTransaction: boolean
  onScroll?: () => void
  resetFilters?: () => void
  navigateToAddCash?: () => void
}

export const TransactionList: React.FunctionComponent<TransactionListProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { apiError, totalRecordDetails, isTdsEnable } = store.WalletTransactionStore

  const instantWithdrawMessages = store.AppStaticConfigStore.cashierConfig?.withdrawFlowMessages?.instant || WITHDRAW_MESSAGES.instant
  const { transactionType, onRevert, onScroll, resetFilters, navigateToAddCash } = props

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [showWithdrawRevertedAnimationId, setShowWithdrawRevertedAnimationId] = useState()
  const [refreshedTransactionList, setRefreshedTransactionList] = useState(false)
  const lottieRef = useRef(null)

  const isAppMinimized = store.isAppMinimized

  const { totalPages, transactions, filterValues } = store.WalletTransactionStore

  useEffect(() => {
    if (!isAppMinimized) {
      lottieRef.current?.play()
    }
  }, [isAppMinimized])

  useEffect(() => {
    (async () => {
      if (filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY]) {
        setIsPageLoading(true)
        await store.WalletTransactionStore.fetchTransactions(filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY], 0)
        setIsPageLoading(false)
      }
    })()
  }, [filterValues])

  const refreshTransactionListWithoutLoading = useCallback(async() => {
    await store.WalletTransactionStore.fetchTransactions(transactionType, 0, false)
    setRefreshedTransactionList(!refreshedTransactionList)
  }, [transactionType, refreshedTransactionList])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await store.WalletTransactionStore.fetchTransactions(transactionType, 0, false)
    setIsRefreshing(false)
  }

  const RenderTransactionDate = ({ txnDate, index }) => {
    if (filterValues[TRANSACTIONS_FILTER_TYPE.SORT] !== TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.SORT] || !txnDate) {
      return null
    }
    const date = new Date(txnDate)
    const previousDate = index > 0 ? new Date(transactionType === TransactionType.GAMEPLAY ? (transactions[index - 1].buyOut?.date_time || transactions[index - 1].buyIn?.date_time) : transactions[index - 1].date) : null

    if (!!previousDate && isSameDate(date, previousDate)) {
      return null
    }

    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(today.getDate() - 1)

    return (
      <CustomView style={[styles.TransactionDateContainer, index === 0 && styles.TransactionDateAtIndexZero]}>
        <CustomText style={styles.TransactionDateText}>{isSameDate(today, date) ? 'Today' : isSameDate(yesterday, date) ? 'Yesterday' : getFormattedDate(date, DATE_FORMAT.DD_MMMM_YYYY)}</CustomText>
      </CustomView>
    )
  }

  const renderItem = ({ item, index }) => {
    const onRevertPress = (showRevertModal = true) => {
      trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_REVERT_CLICKED, rootStore?.AuthStore, {
        amount: item?.amount || 0,
        processing_fee: item?.feeDeducted || 0,
        tds: item?.tdsDeducted || 0,
        mode: item?.paidMode || ''
      })
      onRevert(item.transId, item.txnType, 'cash', showRevertModal)
      setShowWithdrawRevertedAnimationId(item.transId)
    }
    return (
      <CustomView>
        <RenderTransactionDate txnDate = {item.txnType === TransactionType.GAMEPLAY ? (item.buyOut?.date_time || item.buyIn?.date_time) : item.date} index={index} />
        <TransactionListItem
          transaction={item}
          transactionType={item.txnType}
          onRevertPress={onRevertPress}
          showWithdrawRevertedAnimation={showWithdrawRevertedAnimationId === item.transId}
          setShowWithdrawRevertedAnimationId={setShowWithdrawRevertedAnimationId}
          refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
          instantWithdrawMessages={instantWithdrawMessages}
        />
      </CustomView>
    )
  }

  const onEndReached = () => {
    if (isRefreshingFromBottom || isRefreshing) return
    (async() => {
      if (transactions.length > 0 && totalPages[transactionType] > transactions.length) {
        setIsRefreshingFromBottom(true)
        await store.WalletTransactionStore.fetchTransactions(transactionType, 1)
        setIsRefreshingFromBottom(false)
      }
    })()
  }

  const isDefaultFilterActive = () => filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY] === TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.CATEGORY] &&
      filterValues[TRANSACTIONS_FILTER_TYPE.DURATION] === TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.DURATION] &&
      filterValues[TRANSACTIONS_FILTER_TYPE.SORT] === TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.SORT]

  const ListEmptyComponent = () => {
    const showDepositCta = (isDefaultFilterActive() && !transactions.length) || (transactionType === TransactionType.DEPOSIT && totalRecordDetails?.[TransactionType.DEPOSIT] < 1)
    return (
      <CustomView style={styles.EmptyViewContainer}>
        <SVGS.NoDataIcon />
        <CustomText style={styles.NoTransactionsHeading}>{showDepositCta ? 'You have no transactions yet' : 'No transaction found for applied filter'}</CustomText>
        <CustomText style={styles.NoTransactionsSubHeading}>{showDepositCta ? 'Make your first deposit and get exclusive offers' : 'Modify filter and try again'}</CustomText>
        <CustomTouchableOpacity style={showDepositCta ? styles.DepositCtaButton : styles.ClearFiltersButton} onPress={showDepositCta ? navigateToAddCash : resetFilters}>
          <CustomText style={showDepositCta ? styles.DepositCtaText : styles.ClearFiltersText}>{showDepositCta ? 'Deposit now' : 'Clear filters'}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  const ListErrorComponent = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomLottieView ref={lottieRef} source={Lotties.CashierTransactionApiFailed} style={styles.FailedLottie} autoPlay={true} loop={true} />
      <CustomText style={[styles.NoTransactionsHeading, styles.FailedText]}>{'We are presently unable to fetch your details'}</CustomText>
    </CustomView>
  )

  const ListFooterComponent = () => (
    <CustomView style={styles.ListFooterHeight}>
      {isRefreshingFromBottom
        ? (
          <ActivityIndicator
            hidesWhenStopped={true}
            color={isDark ? colors.palette.white : colors.palette.blue04}
            size='large'
          />
        )
        : null}
    </CustomView>
  )

  const rootStore = useStores()
  const onPressTDSToggle = async (isTdsEnable) => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_TDS_CLICKED, rootStore?.AuthStore, {
      source: 'withdraw'
    })
    setIsPageLoading(true)
    store.WalletTransactionStore.toggleTdsEnable(isTdsEnable)
    await store.WalletTransactionStore.fetchTransactions(transactionType, 0)
    setIsPageLoading(false)
  }

  const TDSToggle = () => {
    if (transactionType !== TransactionType.WITHDRAWALS || (!isPageLoading && !transactions.length && !isTdsEnable)) return null
    return (
      <CustomView style={styles.TDSToggleContainer}>
        <CustomView style={styles.TaxIconContainer}>
          <SVGS.TaxIcon />
        </CustomView>
        <CustomText style={styles.TDSOnlyText}>{'View TDS only'}</CustomText>
        <Switch
          style={styles.TDSSwitch}
          thumbStyle={styles.TDSSwitchThumb}
          inActiveTrackColor={colors.palette.greyBDB}
          activeTrackColor={colors.palette.blueF7}
          onValueChange={onPressTDSToggle}
          value={isTdsEnable}
        />
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.Container}>
      <PaymentPolling refreshTransactionList={refreshTransactionListWithoutLoading} transactionType={transactionType} />
      {TDSToggle()}
      {isPageLoading
        ? <TransactionListShimmer />
        : apiError
          ? <>
            <ListErrorComponent />
          </>
          : <>
            <Animated.FlatList
              keyExtractor={(item, index) => `${item.transId}-${item.subTypeKey}-${index}`}
              data={transactions}
              renderItem={renderItem}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.7}
              onRefresh={onRefresh}
              refreshing={isRefreshing}
              ListEmptyComponent={(isPageLoading) ? null : ListEmptyComponent}
              ListFooterComponent={ListFooterComponent}
              style={styles.ListingContainer}
              contentContainerStyle={styles.ListingContentContainer}
              onScroll={onScroll}
              extraData={refreshedTransactionList}
              scrollEventThrottle={16}
            />
          </>
      }

    </CustomView>
  )
})
