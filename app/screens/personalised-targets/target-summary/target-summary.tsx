import React, { useRef, useState, useEffect } from 'react'
import { FlatList, View, Text, RefreshControl } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images } from '@utils'
import { colors, useTheme } from '@theme'

import { makeStyles } from './target-summary.styles'
import { TargetSummaryStats } from './components/target-summary-stats/target-summary-stats'
import { ActiveTargetItem } from './components/active-target-item/active-target-item'
import { RecentClaimHeader } from './components/recent-claims-header/recent-claims-header'
import { useStores } from '@models'
import { ClaimedDetailItem } from '../../../screens/recent-claims/components/claimed-detail-row/claimed-detail-row'
import { translate } from '@translate'

interface TargetSummaryScreenProps {}

enum RENDER_ITEM_TYPE {
  TARGET_SUMMARY_STATS = 'targetSummaryStats',
  NO_ACTIVE_TARGETS = 'noActiveTargets',
  ACTIVE_TARGETS = 'activeTargets',
  RECENT_CLAIMS_EMPTY_LIST = 'recentClaimsEmptyList',
  RECENT_CLAIMS_HEADER = 'recentClaimsHeader',
  VIEW_ALL_CLAIMS = 'viewAllClaims'
}

export const TargetSummary: React.FunctionComponent<TargetSummaryScreenProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const {
    activeTargets = [],
    hasExpiredTargets = false,
    totalWinningAmount = 0,
    isLoadingUserTargetSumary = false,
    recentClaims: list = [],
    fetchRecentClaims,
    recentClaimsFiltersEdited
  } = store.PersonalisedTargetStore

  const [isRefreshing, setRefreshing] = useState(false)

  const getSummaryData = () => {
    fetchRecentClaims(recentClaimsFiltersEdited)
    store.PersonalisedTargetStore.fetchUserTargetSummary()
  }

  useEffect(() => {
    fetchRecentClaims(recentClaimsFiltersEdited)
  }, [recentClaimsFiltersEdited])

  useEffect(() => {
    getSummaryData()
  }, [])

  const hasActiveTargets = !!activeTargets?.length

  const tempData = [{ type: RENDER_ITEM_TYPE.TARGET_SUMMARY_STATS }, { type: RENDER_ITEM_TYPE.NO_ACTIVE_TARGETS }]
  if (hasActiveTargets) {
    tempData[1] = { type: RENDER_ITEM_TYPE.ACTIVE_TARGETS }
  }
  if (!list?.length) {
    tempData.push({ type: RENDER_ITEM_TYPE.RECENT_CLAIMS_EMPTY_LIST })
  } else {
    tempData.push({ type: RENDER_ITEM_TYPE.RECENT_CLAIMS_HEADER }, ...list, { type: RENDER_ITEM_TYPE.VIEW_ALL_CLAIMS })
  }

  const handleViewExpiredTargets = () => {
    navigation.navigate('ExpiredTargetsList')
  }

  const EmptyListItem = () => {
    return (
            <GenericErrorLottie
                containerStyle={styles.LottieContainerStyle}
                isLottie={false}
                isImage={true}
                lottieSource={images['no_claim_icon']}
                detail={translate('personalisedTarget.noClaimsText')}
                info={translate('personalisedTarget.completedTargetShowMsg')}
                style={styles.EmptyListContainer}
            />
    )
  }

  const ViewExpiredTargets = () => (
        <CustomTouchableOpacity onPress={handleViewExpiredTargets} style={styles.ViewExpiredTargetsButton}>
            <Text style={styles.ViewExpiredTargetText}>
                {translate('personalisedTarget.viewExpiredTargets')}
            </Text>
            <CustomImage tintColor={colors.palette.white} resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ArrowDown} />
        </CustomTouchableOpacity>
  )

  const handleViewAllClaimPress = useRef(() => navigation.navigate('RecentClaims')).current

  const ViewAllClaims = () => (
        <View style={styles.ViewClaimContainer}>
            <CustomTouchableOpacity onPress={handleViewAllClaimPress} style={styles.ViewClaimButton}>
                <Text style={styles.ViewClaimText}>
                    {translate('personalisedTarget.viewAllClaims')}
                </Text>
                <CustomImage tintColor={isDark ? colors.palette.white : colors.palette.black} resizeMode={'contain'} source={images['thin_arrow_down']} style={styles.ArrowDown} />
            </CustomTouchableOpacity>
        </View>
  )

  const NoActiveTargets = () => {
    return (
            <View style={styles.NoActiveContainer}>
                <CustomImage source={images['no_active_target']} style={styles.NoActiveIcon} />
                {
                    hasExpiredTargets
                      ? <ViewExpiredTargets /> : null
                }
            </View>
    )
  }

  const handleActiveTargetPress = useRef((id: number) => {
    navigation.navigate('TargetDetails', { targetId: id })
  }).current

  const GetActiveTargets = () => {
    return (
            <View style={styles.GetActiveTargetContainer}>
                {
                    activeTargets.map((target, index) =>
                        <CustomTouchableOpacity
                            key={`active-target-in-summary-${target.targetId}-${index}`}
                            onPress={() => handleActiveTargetPress(target?.targetId)}>
                            <ActiveTargetItem targetData={target} />
                        </CustomTouchableOpacity>
                    )
                }
                {
                    hasExpiredTargets
                      ? <ViewExpiredTargets /> : null
                }
            </View>
    )
  }

  const RecentClaimItem = ({ item }) => (
        <View style={styles.RecentClaimContainer}>
            <View style={styles.ClaimItemContainer}>
                <ClaimedDetailItem {...item} />
            </View>
        </View>
  )

  const renderItem = ({ item }) => {
    switch (item.type) {
      case RENDER_ITEM_TYPE.TARGET_SUMMARY_STATS:
        return <TargetSummaryStats totalWinningAmount={totalWinningAmount} />
      case RENDER_ITEM_TYPE.NO_ACTIVE_TARGETS:
        return <NoActiveTargets />
      case RENDER_ITEM_TYPE.ACTIVE_TARGETS:
        return <GetActiveTargets />
      case RENDER_ITEM_TYPE.RECENT_CLAIMS_EMPTY_LIST:
        return <EmptyListItem />
      case RENDER_ITEM_TYPE.RECENT_CLAIMS_HEADER:
        return <RecentClaimHeader />
      case RENDER_ITEM_TYPE.VIEW_ALL_CLAIMS:
        return <ViewAllClaims />
      default:
        return <RecentClaimItem item={item} />
    }
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await getSummaryData()
    setRefreshing(false)
  }

  return (
        <CustomImageBackground style={{
          flex: 1
        }} source={images['target_summary_bg']}>
            <ScreenHeader
                title={'Your Targets'}
                containerStyle={{
                  backgroundColor: 'transparent'
                }}
            />
            {!isRefreshing && isLoadingUserTargetSumary ? (
                <LoadProgress containerStyle={styles.LoadingContainer} />
            ) : (
                <FlatList
                    keyExtractor={(_, index) => `target-summary-${index}`}
                    stickyHeaderIndices={[2]}
                    removeClippedSubviews={false}
                    data={tempData}
                    refreshing={isRefreshing}
                    refreshControl={
                        <RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} />
                    }
                    renderItem={renderItem}
                    ListFooterComponent={
                        tempData?.length ? (
                            <View style={[styles.ListFooter, { height: tempData.length <= 3 ? 350 - (tempData.length * 30) : 50 }]} />
                        ) : null
                    }
                />
            )}
        </CustomImageBackground>
  )
})
