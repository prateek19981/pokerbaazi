import * as React from 'react'
import { useState, useRef, useEffect } from 'react'
import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, CustomGradient, CustomImage, GenericErrorLottie, LoadProgress } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

import { styles } from '../history/history.styles'
import { FilterButtons } from '../filter-buttons/filter-buttons'

const ScreenID = 'RewardsHistory'

export interface HistoryProps {
}

const transactionsData = [
  {
    id: 1,
    date: 'June, 2021',
    statusTo: 'Upgraded to',
    memberShipStatus: 'Gold',
    transactionType: 'Total Diamonds',
    rewardPoints: 250,
  },
  {
    id: 2,
    date: 'May 08 , 2021 - May 15, 2021',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Total Commission Balance',
    rewardPoints: 250,
  },
  {
    id: 3,
    date: 'June 5, 2021 02:00PM',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Total Diamonds',
    rewardPoints: 250,
  },
  {
    id: 4,
    date: 'June, 2021',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Net Commission Balance',
    rewardPoints: 250,
    balanceType: 'Commission Balance',
  },
  {
    id: 5,
    date: 'June 5, 2021 02:00PM',
    refId: 'Ref no. 2345687900122',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Consumed',
    rewardPoints: 900,
    balanceType: 'Prize Claimed',
    productType: 'Apple Airpods Pro',
  },
  {
    id: 6,
    date: 'May, 2021',
    statusTo: 'Degraded to',
    memberShipStatus: 'Gold',
    transactionType: 'Total Diamonds',
    rewardPoints: 250,
  },
  {
    id: 7,
    date: 'June 5, 2021 02:00PM',
    refId: 'Ref no. 2345687900122',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Consumed',
    rewardPoints: 650,
    balanceType: 'Ticket 1109875643',
    productType: 'The Submit 50 Lac GTD ( RE )',
  },
  {
    id: 8,
    date: 'June 5, 2021 02:00PM',
    refId: 'Ref no. 2345687900122',
    statusTo: '',
    memberShipStatus: 'Platinum',
    transactionType: 'Consumed',
    rewardPoints: 250,
    balanceType: 'Commission Balance',
    productType: '',
  },
]

const ITEM_HEIGHT = 406

/**
 * Describe your component here
 */
export const History: React.FunctionComponent<HistoryProps> = observer((props) => {

  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const rootStore = useStores()

  const { fetchRewardsHistoryCategories, rewardsHistoryCategories, fetchRewardsHistoryTransactions, rewardsHistoryTransactions, totalRecords } = rootStore.MyRewardStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchRewardsHistoryTransactions(ScreenID, filterRef.selectedFilter, 0)
      await fetchRewardsHistoryCategories(ScreenID)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isScrollLoading || isRefreshing || isLoading) return
    setIsRefreshing(true)
    await fetchRewardsHistoryTransactions(ScreenID, filterRef.selectedFilter, 0)
    setIsRefreshing(false)
  }

  const onEndReached = async () => {
    if (isScrollLoading || isRefreshing || isLoading) return
    if (totalRecords['totalHistoryTransactions'] > rewardsHistoryTransactions.length) {
      setIsScrollLoading(true)
      await fetchRewardsHistoryTransactions(ScreenID, filterRef.selectedFilter, 0)
      setIsScrollLoading(false)
    }
  }

  const getDataFilter = async (selectedFilter) => {
    setIsLoading(true)
    await fetchRewardsHistoryTransactions(ScreenID, selectedFilter, 0)
    filterRef.selectedFilter = selectedFilter
    setIsLoading(false)
  }

  const getIcon = (title: string) => {
    if (title.toLowerCase().includes('diamond')) {
      return {
        iconName: 'image_diamond_reward_icon',
        iconStyle: styles.DiamondIcon,
        backgroundColor: colors.palette.blueEB,
      }
    } else {
      return {
        iconName: 'image_commission_balance_reward_icon',
        iconStyle: styles.ClaimBenefitsIcon,
        backgroundColor: colors.palette.yellowBE,
      }
    }
  }

  const getStatusToColor = (statusToType: string) => {
    if (statusToType.toLowerCase().includes('upgraded')) {
      return { color: colors.palette.green22 }
    } else if (statusToType.toLowerCase().includes('degraded')) {
      return { color: colors.palette.redE8 }
    }
    return {}
  }

  const upperRightComponent = (item) => {
    return (
      <>
        {item.txnType === 'reward_store_claim_transaction' ? (
          <Text style={styles.ReferenceId}>Ref no. {item.txnId}</Text>
        ) : (
          <View style={[styles.StatusTextContainer, {
            backgroundColor: item.memberShipStatus.toLowerCase() === 'gold' ? colors.palette.gold01 : colors.palette.white,
            borderColor: item.memberShipStatus.toLowerCase() === 'gold' ? colors.palette.goldFF : colors.palette.grayB9,
          }]}>
            {item.memberShipStatus.toLowerCase() !== 'gold' && <CustomGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              locations={[0, 0.3, 0.9]}
              colors={[colors.palette.grayB9, colors.palette.grayD4, colors.palette.grayB9]}
              style={styles.MemberShipStatusGradient}
            />}
            <Text style={[styles.StatusText, { color: colors.palette.gold76 }]}>{item.memberShipStatus}</Text>
          </View>
        )
        }
      </>
    )
  }

  const getLeftComponent = (item) => {
    return (
      <>
        {item.txnType === 'reward_store_claim_transaction' ? (
          <View>
            <View style={styles.ConsumedRewardPointsContainer}>
              <Text style={styles.ConsumedRewardPoints}>{item.diamondConsumed}</Text>
              <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
            </View>
            <Text style={styles.BalanceType}>Consumed</Text>
          </View>
        ) : (
          <View>
            <Text style={styles.DescriptionText1}>{item.title}</Text>
          </View>
        )}
      </>
    )
  }

  const getRightComponent = (item) => {
    return (
      <>
        {item.txnType === 'reward_store_claim_transaction' && !item.redemptionType.toLowerCase().includes('commission') ? (
          <View style={styles.RightComponent}>
            <Text style={styles.ProductConsumed}>{item.title}</Text>
            <Text style={styles.BalanceType}>{item.redemptionType}</Text>
          </View>
        ) : (
          <View style={styles.RightComponent}>
            <View style={[styles.RewardsPointsContainer, { backgroundColor: getIcon(item.title).backgroundColor }]}>
              <CustomImage source={images[getIcon(item.title).iconName]}
                style={getIcon(item.title).iconStyle} />
              <Text style={styles.DescriptionText2}>{item.rewardPoints}</Text>
            </View>
            {item.txnType ? <Text style={styles.BalanceType}>{item.txnType}</Text> : null}
          </View>
        )}
      </>
    )
  }

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={[styles.HistoryContainer, { marginTop: index === 0 ? 0 : 12 }]}>
        <View style={styles.HistoryHeader}>
          <Text style={styles.DateText}>{moment(item.date).format('MMM D, yyyy hh:mmA')}</Text>
          <View style={styles.StatusHeader}>
            {item.statusTo && <Text style={[styles.StatusToText, getStatusToColor(item.statusTo)]}>{item.statusTo}</Text>}
            {upperRightComponent(item)}
          </View>
        </View>
        <View style={styles.HistoryBody}>
          <View style={styles.HistoryBodyContainer}>
            {getLeftComponent(item)}
            {getRightComponent(item)}
          </View>
        </View>
      </CardView>
    )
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
    isScrollLoading
      ? (
        <ActivityIndicator
          style={styles.ActivityIndicator}
          hidesWhenStopped={true}
          color={colors.palette.blue04}
          size='large'
        />)
      : null
  )

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.BaseContainer}>
      {rewardsHistoryTransactions.length > 0 ? <View style={styles.FilterButtons}>
        <FilterButtons filters={rewardsHistoryCategories} setDataFilter={getDataFilter}/>
      </View> : null}
      {isLoading ? <LoadProgress visible={true}/> : <FlatList
        keyExtractor={(item) => item.txnId }
        contentContainerStyle={styles.ListContentContainer}
        data={rewardsHistoryTransactions}
        renderItem={renderItem}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
        getItemLayout={getItemLayout}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={listFooterComponent}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
      />}
    </View>
  )
})
