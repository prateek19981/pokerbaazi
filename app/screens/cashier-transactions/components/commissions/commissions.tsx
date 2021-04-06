import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import moment from 'moment'
import { observer } from 'mobx-react-lite'

import { styles } from './commissions.styles'
import { CardView, GenericErrorLottie, LoadProgress, useToaster } from '@components'

import { convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import { translate } from '../../../../i18n'

export interface CommissionsScreenProps {
}

const ScreenID = 'CommissionsMyTransaction'
const ITEM_HEIGHT = 100
const noResultsImage = images['image_no_results']

export const Commissions: React.FunctionComponent<CommissionsScreenProps> = observer(() => {

  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchTransactions,
    totalPages,
    transactions,
    commissionsTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WalletTransactionStore)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.commission)
      setIsLoading(false)
    })()

    return () => {
      // resetData(WalletTransactionTabs.commission, ScreenID)
    }

  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.commission)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status.toLowerCase() === 'pending' || item.status.toLowerCase() === 'initiated') ? 'yellow00' : (item.status.toLowerCase() === 'success' || item.status.toLowerCase() === 'approved') ? 'green22' : 'brown73'
    return (
      <CardView style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>
            {item.transId}
          </Text>
          <Text style={styles.RightText}>
            {moment(item.date).format('Do MMM, YYYY HH:mm:ss')}
          </Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
          <View style={styles.Content}>
            <Text style={[styles.RightText, { color: colors.palette[statusColor] }]}>{item.status}</Text>
            <Text style={styles.RightText}>Closing Balance:{'\u20B9'}{convertNumberToCommasKLC(item.balance, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > commissionsTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.commission, 1)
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
