import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { observer, useObserver } from 'mobx-react-lite'
import { Animated, ScrollView, Text, TouchableOpacity, View, FlatList, ActivityIndicator } from 'react-native'
import { styles } from './deposits.styles'
import { CardView, GenericErrorLottie, InfoButton, LoadProgress, OtpModal, useToaster } from '../../../../components'
import { colors, Icon } from '@theme'
import { FilterButtonsProps } from '../../../home-tourney-details/components/filter-buttons/filter-buttons.props'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'
import { WalletTransactionTabs } from '../../../../models/wallet-transaction/constant'
import moment from 'moment'
import { GAME_TYPES } from '../../../drawer-hand-history/constants'
import { translate } from '../../../../i18n'

const ScreenID = 'DepositsMyTransaction'
const noResultsImage = images['image_no_results']
const ITEM_HEIGHT = 103

export interface DepositsScreenProps {}

export const Deposits: React.FunctionComponent<DepositsScreenProps> = observer(props => {
  const rootStore = useStores()
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const {
    fetchTransactions,
    totalPages,
    depositTransactions,
    resetData,
  } = rootStore.WalletTransactionStore

  useToaster(ScreenID, rootStore.WithDrawStore)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.deposit)
      setIsLoading(false)
    })()

    // return () => {
    //   resetData(WalletTransactionTabs.deposit, ScreenID)
    // }

  }, [])

  const onRefresh = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    setIsRefreshing(true)
    await fetchTransactions(ScreenID, WalletTransactionTabs.deposit)
    setIsRefreshing(false)
  }

  const renderItem = useCallback(({ item, index }) => {
    const statusColor = (item.status === 'Pending' || item.status === 'Initiated') ? 'yellow00' : (item.status === 'Success' || item.status === 'Approved') ? 'green22' : 'brown73'
    return (
      <CardView key={item.transId} style={styles.CardContainer}>
        <View style={styles.TextContainer}>
          <Text style={styles.LeftText}>{item.transId}</Text>
          <Text style={styles.RightText}>{moment(item.date).format('Do MMM, HH:mm')}</Text>
        </View>
        <View style={styles.CardContent}>
          <View style={{ }}>
            <Text style={styles.LeftTextType}>{item.subType}</Text>
            <View style={[styles.LeftTextStatusContainer, { backgroundColor: colors.palette[statusColor] }]}>
              <Text style={styles.LeftTextStatus}>{item.status}</Text>
            </View>
          </View>
          {(item.depositCode !== '') &&
          <View style={styles.DepositCodeContainer}>
            <View style={styles.ScissorIcon}>
              <Icon size={14} name={'scissor-icon'} color={colors.palette.blue67} />
            </View>
            <TouchableOpacity style={styles.DepositCodeButton}>
              <Text style={styles.DepositCodeButtonText}>{item.depositCode}</Text>
            </TouchableOpacity>
          </View>
          }
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>{'\u20B9'}{convertNumberToCommasKLC(item.amount, false, true)}</Text>
          </View>
        </View>
      </CardView>
    )
  }, [])

  const onEndReached = async () => {
    if (isRefreshingFromBottom || isRefreshing) return
    if (totalPages[ScreenID] > depositTransactions.length) {
      setIsRefreshingFromBottom(true)
      await fetchTransactions(ScreenID, WalletTransactionTabs.deposit, 1)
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
        // item.balance to be removed from keyExtractor
          keyExtractor={(item) => item.transId}
          data={depositTransactions}
          renderItem={renderItem}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.7}
          getItemLayout={getItemLayout}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          ListEmptyComponent={listEmptyComponent}
          ListFooterComponent={
            isRefreshingFromBottom
              ? (
                <ActivityIndicator
                  style={styles.ActivityIndicator}
                  hidesWhenStopped={true}
                  color={colors.palette.blue04}
                  size='large'
                />)
              : null
          }
        />
      }
    </View>
  )
})
