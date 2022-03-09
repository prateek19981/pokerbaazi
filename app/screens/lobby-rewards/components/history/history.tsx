import * as React from 'react'
import { useState, useRef, useEffect } from 'react'
import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, GenericErrorLottie, LoadProgress } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

import Presets from './history.presets'
import { styles } from '../history/history.styles'
import { FilterButtons } from '../filter-buttons/filter-buttons'
import { TabNames } from '@constants'

const screenId = 'RewardsHistory'

export interface HistoryProps {
  activeTab: string,
  onRefresh: (triggerFunc) => void,
  isRefreshing: boolean
}

const ITEM_HEIGHT = 406

/**
 * Describe your component here
 */
export const History: React.FunctionComponent<HistoryProps> = observer((props) => {

  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const filterRef = useRef({ selectedFilter: 'all' }).current
  const rootStore = useStores()

  const { activeTab, isRefreshing, onRefresh } = props
  const { fetchRewardsHistoryCategories, rewardsHistoryCategories, fetchRewardsHistoryTransactions, rewardsHistoryTransactions, totalRecords, isHistoryVisited } = rootStore.MyRewardStore

  useEffect(() => {
    if (activeTab === TabNames.HISTORY && !isHistoryVisited) {
      (async () => {
        setIsLoading(true)
        await fetchRewardsHistoryTransactions(screenId, filterRef.selectedFilter, 0)
        await fetchRewardsHistoryCategories(screenId)
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === TabNames.HISTORY && isRefreshing) {
      onRefresh(() => fetchRewardsHistoryTransactions(screenId, filterRef.selectedFilter, 0, true))
    }
  }, [isRefreshing])

  const onEndReached = async () => {
    if (isScrollLoading || isRefreshing || isLoading) return
    if (totalRecords['totalHistoryTransactions'] > rewardsHistoryTransactions.length) {
      setIsScrollLoading(true)
      await fetchRewardsHistoryTransactions(screenId, filterRef.selectedFilter, 1, true)
      setIsScrollLoading(false)
    }
  }

  const getDataFilter = async (selectedFilter) => {
    setIsLoading(true)
    await fetchRewardsHistoryTransactions(screenId, selectedFilter, 0, true)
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

  const getStatusToColor = (levelChangeStatus: string) => {
    if (levelChangeStatus.toLowerCase().includes('upgraded')) {
      return { color: colors.palette.green22 }
    } else {
      return { color: colors.palette.redE8 }
    }
  }

  const upperLeftComponent = (item) => {
    switch (item.txnType) {
      case 'diamond_rewards':
      case 'tournament_fee_waiver':
        return <Text style={styles.DateText}>{formatDate(item.month, DATE_FORMAT.MMMM_yyyy ,DATE_FORMAT.MM_yyyy)}</Text>
      case 'weekly_bonus':
        return <View style={styles.WeeklyBonusData}>
          <Text style={styles.DateText}>{formatDate(item.weekStart, DATE_FORMAT.MMM_DD_YYYY,   DATE_FORMAT.DD_MM_yyyy)} - </Text>
          <Text style={styles.DateText}>{formatDate(item.weekEnd, DATE_FORMAT.MMM_DD_YYYY,   DATE_FORMAT.DD_MM_yyyy)}</Text>
        </View>
      default:
        return <Text style={styles.DateText}>{formatDate(item.dateTime, DATE_FORMAT.MMMM_D_yyyy_hh_mm_A)}</Text>
    }
  }

  const upperRightComponent = (item) => {
    const userLevel = item.newLevel?.toLowerCase() || item.currentLevel?.toLowerCase()
    switch (item.txnType) {
      case 'prizes_claimed':
        return <Text style={styles.ReferenceId}>Ref no. {item.txnId}</Text>
      default:
        return <View style={[styles.MemberShipStatusCardContainer, {
          borderColor: Presets[userLevel].borderColor,
        }]}>
          <CustomImage style={styles.MemberShipStatusCardImage} source={Presets[userLevel].bgImage} />
          <Text style={[styles.StatusText, { color: Presets[userLevel].textColor }]}>{item.newLevel ? item.newLevel : item.currentLevel}</Text>
        </View>
    }
  }

  const getLeftComponent = (item) => {
    switch (item.txnType) {
      case 'prizes_claimed':
        return <View>
          <View style={styles.ConsumedRewardPointsContainer}>
            <Text style={styles.ConsumedRewardPoints}>{item.diamondConsumed}</Text>
            <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
          </View>
          <Text style={styles.BalanceType}>Consumed</Text>
        </View>
      default:
        return <View>
          <Text style={styles.DescriptionText1}>{item.title}</Text>
        </View>
    }
  }

  const getRightComponent = (item) => {
    switch (item.txnType) {
      case 'prizes_claimed':
        return (
          item.redemptionType && item.redemptionType.toLowerCase().includes('commission') ? (<View style={styles.RightComponent}>
            <View style={[styles.RewardsPointsContainer, { backgroundColor: getIcon(item.title).backgroundColor }]}>
              <CustomImage source={images[getIcon(item.title).iconName]}
                style={getIcon(item.title).iconStyle} />
              <Text style={styles.DescriptionText2}>{item.title}</Text>
            </View>
            {item.redemptionType ? <Text style={styles.BalanceType}>{item.redemptionType}</Text> : null}
          </View>) : (<View style={styles.RightComponent}>
            <Text style={styles.ProductConsumed}>{item.title}</Text>
            <Text style={styles.BalanceType}>{item.redemptionType}</Text>
          </View>)
        )
      default:
        return <View style={styles.RightComponent}>
          <View style={[styles.RewardsPointsContainer, { backgroundColor: getIcon(item.title).backgroundColor }]}>
            <CustomImage source={images[getIcon(item.title).iconName]}
              style={getIcon(item.title).iconStyle} />
            <Text style={styles.DescriptionText2}>{item.diamond}</Text>
          </View>
          {item.redemptionType ? <Text style={styles.BalanceType}>{item.redemptionType}</Text> : null}
        </View>
    }
  }

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={[styles.HistoryContainer, { marginTop: index === 0 ? 0 : 12 }]}>
        <View style={styles.HistoryHeader}>
          {upperLeftComponent(item)}
          <View style={styles.StatusHeader}>
            {item.levelChangeStatus ? <Text style={[styles.StatusToText, getStatusToColor(item.levelChangeStatus)]}>{item.levelChangeStatus}</Text> : null}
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
    <View style={styles.Container}>
      <View style={styles.FilterButtons}>
        <FilterButtons filters={rewardsHistoryCategories} setDataFilter={getDataFilter}/>
      </View>
      {isLoading ? <LoadProgress visible={true}/> : <FlatList
        maxToRenderPerBatch={5}
        listKey={'History'}
        keyExtractor={(item) => item.txnId}
        contentContainerStyle={styles.ListContentContainer}
        style={styles.ListContainer}
        data={
          rewardsHistoryTransactions && rewardsHistoryTransactions.length
            ? rewardsHistoryTransactions
            : []
        }
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        ListEmptyComponent={listEmptyComponent}
        ListFooterComponent={listFooterComponent}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
      />}
    </View>
  )
})
