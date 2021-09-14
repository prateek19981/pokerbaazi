import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, GenericErrorLottie, LoadProgress } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './fantasy-cricket.styles'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'

const ITEM_HEIGHT = 89
const screenId = 'fantasyCricket'

export interface FantasyCricketProps {
}

export const FantasyCricket: React.FunctionComponent<FantasyCricketProps> = observer(() => {
  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { totalPages, fantasyCricketTransactions } = rootStore.WalletTransactionStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.fantasyCricket)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.fantasyCricket)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView style={[styles.CardContainer, index === 0 && { marginTop: 7 }]}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('MMM D, yyyy hh:mmA')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <View style={styles.StatusContainer}>
              <Text style={styles.LeftTextType}>{item.subType}</Text>
              <View style={styles.LeftTextStatusContainer}>
                <Text style={styles.LeftTextStatus}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[screenId] > fantasyCricketTransactions.length) {
      setIsRefreshingFromBottom(true)
      await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.fantasyCricket, 1)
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
      )
        : <FlatList
          keyExtractor={(item) => item.transId}
          data={fantasyCricketTransactions}
          renderItem={renderItem}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.7}
          onRefresh={onRefresh}
          getItemLayout={getItemLayout}
          refreshing={isRefreshing}
          ListEmptyComponent={listEmptyComponent}
          ListFooterComponent={listFooterComponent}
        />
      }
    </View>
  )
})
