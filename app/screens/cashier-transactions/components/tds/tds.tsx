import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { styles } from './tds.styles'
import { CardView, GenericErrorLottie, LoadProgress, useToaster } from '@components'
import { colors } from '@theme'

import { useStores } from '@models'

import { convertNumberToCommasKLC, images } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'

import { translate } from '../../../../i18n'

const ITEM_HEIGHT = 103
const noResultsImage = images['image_no_results']
const ScreenID = 'TDS'

export interface TdsScreenProps {
}

export const Tds: React.FunctionComponent<TdsScreenProps> = observer(props => {
  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchTransactions,
    totalPages,
    transactions,
    tdsTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WalletTransactionStore)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.tds)
      setIsLoading(false)
    })()

    return () => {
      // resetData(WalletTransactionTabs.tds, ScreenID)
    }

  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.tds)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status.toLowerCase() === 'pending' || item.status.toLowerCase() === 'initiated') ? 'yellow00' : (item.status.toLowerCase() === 'success' || item.status.toLowerCase() === 'approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={[styles.CardContainer, index === 0 && { marginTop: 7 }]}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, HH:mm')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftTextType}>{item.subType}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
          <View style={styles.Content}>
            <View style={[styles.StatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
              <Text style={styles.TextStatus}>{item.status}</Text>
            </View>
            <Text style={styles.RightTextSubText}>Withdrawal
              Amount: {'\u20B9'}{convertNumberToCommasKLC(item.balance, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > tdsTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.tds, 1)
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
      {isLoading ? (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      ) : <FlatList
        keyExtractor={(item) => item.transId}
        data={tdsTransactions}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        onRefresh={onRefresh}
        getItemLayout={getItemLayout}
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
