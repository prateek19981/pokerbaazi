import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, GenericErrorLottie, LoadProgress } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'

import { styles } from './commissions.styles'

export interface CommissionsScreenProps {
  onRevert: (arg) => void
}

const screenId = 'CommissionsMyTransaction'
const ITEM_HEIGHT = 100

export const Commissions: React.FunctionComponent<CommissionsScreenProps> = observer(() => {

  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { totalPages, commissionsTransactions } = rootStore.WalletTransactionStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.commission)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.commission)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item }) => {
    return (
      <CardView style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>
            {item.transId}
          </Text>
          <Text style={styles.RightText}>{moment(item.date).format('MMM D, yyyy hh:mmA')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftTextType}>{item.subType.substring(0, 25)}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
          <View style={[styles.Content, { justifyContent: 'flex-end' }]}>
            <Text style={styles.RightTextSubText}>Closing Balance:{'\u20B9'}{convertNumberToCommasKLC(item.balance, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[screenId] > commissionsTransactions.length) {
      setIsRefreshingFromBottom(true)
      await rootStore.WalletTransactionStore.fetchTransactions(screenId, WalletTransactionTabs.commission, 1)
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
      )
        : <FlatList
          keyExtractor={item => item.transId}
          data={commissionsTransactions}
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
