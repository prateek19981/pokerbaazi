import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, GenericErrorLottie, LoadProgress, useToaster } from '@components'
import { styles } from './rewards.styles'

import { colors, Icon } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import { translate } from '../../../../i18n'
import RewardsStar from './assets/rewards-star.svg'

export interface RewardsScreenProps {
}

const ScreenID = 'RewardsMyTransaction'
const ITEM_HEIGHT = 100
const noResultsImage = images['image_no_results']

export const Rewards: React.FunctionComponent<RewardsScreenProps> = observer(() => {

  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchTransactions,
    totalPages,
    transactions,
    rewardTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WalletTransactionStore)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.reward)
      setIsLoading(false)
    })()

    return () => {
      // resetData(WalletTransactionTabs.commission, ScreenID)
    }

  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.reward)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    // const statusColor = (item.status.toLowerCase() === 'pending' || item.status.toLowerCase() === 'initiated' || item.status.toLowerCase() === 'order received' || item.status.toLowerCase() === 'processing order' || item.status.toLowerCase() === 'order dispatched') ? 'yellow00' : (item.status.toLowerCase() === 'success' || item.status.toLowerCase() === 'approved' || item.status.toLowerCase() === 'order delivered') ? 'green22' : 'brown73'
    return (
      <CardView style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>
            {item.transId}
          </Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, HH:mm')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.Content}>
            <Text style={styles.LeftTextType}>{!isNaN(item.subType) ? '\u20B9' : null}{!isNaN(item.subType) ? convertNumberToCommasKLC(item.subType, false, true) : item.subType}</Text>
            <Text style={[styles.RightText, { paddingTop: 6, color: colors.palette['green22'] }]}>{item.status}</Text>
          </View>
          <RewardsStar width={14} height={14}/>
          <Text style={styles.BalanceText}>{convertNumberToCommasKLC(item.amount, false, true)}</Text>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > rewardTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.reward, 1)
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
          data={rewardTransactions}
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
