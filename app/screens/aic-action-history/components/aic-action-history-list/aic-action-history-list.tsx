import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomImage, CustomLottieView, CustomText, CustomView } from '@components'
import { AICActionHistoryType, TRANSACTIONS_FILTER_TYPE, TRANSACTIONS_FILTERS_DEFAULT_STATE, TransactionType } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './aic-action-history-list.styles'

import { getImage, Lotties } from '@assets'
import { DATE_FORMAT, getFormattedDate, isSameDate } from '@baazi-games/js-common-utils'
import Animated from 'react-native-reanimated'
import { ActionHistoryListItem } from '../action-history-list-item'
import { TransactionListShimmer } from '../transaction-list-loader'

export interface TransactionListProps{
  transactionType: AICActionHistoryType
  openInfoModal: FunctionType
}

export const ActionHistoryList: React.FunctionComponent<TransactionListProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { apiError } = store.AICStore

  const { transactionType, openInfoModal } = props

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [refreshedTransactionList] = useState(false)
  const lottieRef = useRef(null)

  const isAppMinimized = store.isAppMinimized

  const { totalPages, aicTransactions, filterValues } = store.AICStore

  useEffect(() => {
    if (!isAppMinimized) {
      lottieRef.current?.play()
    }
  }, [isAppMinimized])

  useEffect((): void => {
    (async (): Promise<void> => {
      if (filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY]) {
        setIsPageLoading(true)
        await store.AICStore.fetchActionHistory(filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY], 0)
        setIsPageLoading(false)
      }
    })()
  }, [filterValues])

  const onRefresh = async (): Promise<void> => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await store.AICStore.fetchActionHistory(transactionType, 0, false)
    setIsRefreshing(false)
  }

  const RenderTransactionDate = ({ txnDate, index }): React.ReactNode | null => {
    if (!txnDate) {
      return null
    }
    const date = new Date(txnDate)
    const previousDate = index > 0 ? new Date(aicTransactions[index - 1].date) : null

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

  const renderItem = ({ item, index }): React.JSX.Element => (
    <CustomView>
      <RenderTransactionDate txnDate = {item.date} index={index} />
      <ActionHistoryListItem
        transaction={item}
        transactionType={item.type}
        openInfoModal={openInfoModal}
      />
    </CustomView>
  )

  const onEndReached = (): void => {
    if (isRefreshingFromBottom || isRefreshing) return
    (async(): Promise<void> => {
      if (aicTransactions.length > 0 && totalPages[transactionType] > aicTransactions.length) {
        setIsRefreshingFromBottom(true)
        await store.AICStore.fetchActionHistory(transactionType, 1)
        setIsRefreshingFromBottom(false)
      }
    })()
  }

  const ListEmptyComponent: React.FC = () => (
    <CustomView style={styles.OuterEmptyViewContainer1}>
      <CustomImage source={getImage('image_aic_activity_tracker')} style={styles.ImageIconActivityTracker} />
      <CustomText style={styles.NoActivityHeading1}>{'No Activity Yet'}</CustomText>
      <CustomText style={styles.NoActivitySubHeading1}>{'The ALL-IN CLUB benefits you avail will appear here once you start'}</CustomText>
    </CustomView>
  )

  const ListErrorComponent: React.FC = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomLottieView ref={lottieRef} source={Lotties.CashierTransactionApiFailed} style={styles.FailedLottie} autoPlay={true} loop={true} />
      <CustomText style={[styles.NoTransactionsHeading, styles.FailedText]}>{'We are presently unable to fetch your details'}</CustomText>
    </CustomView>
  )

  const ListFooterComponent: React.FC = () => (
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

  return (
    <CustomView style={styles.Container}>
      {isPageLoading
        ? <TransactionListShimmer />
        : apiError
          ? <>
            <ListErrorComponent />
          </>
          : <>
            <Animated.FlatList
              keyExtractor={(item, index) => `${item.transId}-${item.subTypeKey}-${index}`}
              data={aicTransactions}
              renderItem={renderItem}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.7}
              onRefresh={onRefresh}
              refreshing={isRefreshing}
              ListEmptyComponent={(isPageLoading) ? null : ListEmptyComponent}
              ListFooterComponent={ListFooterComponent}
              style={styles.ListingContainer}
              contentContainerStyle={styles.ListingContentContainer}
              extraData={refreshedTransactionList}
              scrollEventThrottle={16}
            />
          </>
      }

    </CustomView>
  )
})
