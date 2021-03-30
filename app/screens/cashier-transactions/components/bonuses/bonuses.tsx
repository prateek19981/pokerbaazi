import * as React from 'react'
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native'

import { styles } from './bonuses.styles'
import { FilterButtons } from '../real-cash/real-cash'
import { CardView, GenericErrorLottie, LoadProgress } from '../../../../components'
import { colors } from '@theme'
import { useStores } from '@models'
import { useCallback, useEffect, useState } from 'react'
import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'
import { translate } from '../../../../i18n'

const ITEM_HEIGHT = 89
const noResultsImage = images['image_no_results']
const ScreenID = 'Bonus'

export interface BonusScreenProps {
}

export const Bonuses: React.FunctionComponent<BonusScreenProps> = observer(() => {
  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchTransactions,
    totalPages,
    transactions,
    bonusTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.bonus)
      setIsLoading(false)
    })()

    return () => {
      // resetData(WalletTransactionTabs.bonus, ScreenID)
    }
  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.bonus)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView style={[styles.CardContainer, index === 0 && { marginTop: 7 }]}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, YYYY HH:mm:ss')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftText}>{item.subType}</Text>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > bonusTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.bonus, 1)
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
      )
        : <FlatList
          keyExtractor={(item) => item.transId}
          data={bonusTransactions}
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
