import React, { useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useTheme, Icon } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'

import { PersonalisedTargetSummaryStats } from './components/personalised-target-summary-stats/personalised-target-summary-stats'
import { PersonalisedTargetSummaryActiveTargetItem } from './components/personalised-target-summary-active-target-item/personalised-target-summary-active-target-item'
import { PersonalisedTargetRecentClaimHeader } from './components/personalised-target-summary-recent-claims-header/personalised-target-summary-recent-claims-header'
import { PersonalisedTargetClaimedDetailItem } from '../personalised-targets-recent-claims/components/personalised-targets-recent-claims-claimed-detail-row/personalised-targets-recent-claims-claimed-detail-row'

import { makeStyles } from './personalised-target-summary.styles'

interface TargetSummaryScreenProps { }

enum RENDER_ITEM_TYPE {
  TARGET_SUMMARY_STATS = 'targetSummaryStats',
  NO_ACTIVE_TARGETS = 'noActiveTargets',
  ACTIVE_TARGETS = 'activeTargets',
  RECENT_CLAIMS_EMPTY_LIST = 'recentClaimsEmptyList',
  RECENT_CLAIMS_HEADER = 'recentClaimsHeader',
  VIEW_ALL_CLAIMS = 'viewAllClaims',
}

const EmptyListItem = ({ styles }) => {
  return (
    <View style={styles.EmptyListContainer}>
      <CustomImage source={images.no_claim_icon} resizeMode={'contain'} style={styles.EmptyListImage} />
      <CustomText style={styles.EmptyListHeading}>{translate('personalisedTarget.noClaimsText')}</CustomText>
      <CustomText style={styles.EmptyListSubHeading}>{translate('personalisedTarget.completedTargetShowMsg')}</CustomText>
    </View>
  )
}

const ViewExpiredTargets = () => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onViewExpiredTargetsPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_EXPIRED_TARGETS_CLICKED, store.AuthStore)
    navigation.navigate('PersonalisedTargetExpiredTargetsList')
  }).current

  return (
    <CustomTouchableOpacity onPress={onViewExpiredTargetsPress} style={styles.ViewExpiredTargetsButton}>
      <CustomText style={styles.ViewExpiredTargetText}>{translate('personalisedTarget.viewExpiredTargets')}</CustomText>
      <Icon name={'more-arrow'} size={10} color={colors.palette.white} />
    </CustomTouchableOpacity>
  )
}

const NoActiveTargets = ({ styles, hasExpiredTargets }) => {
  return (
    <View style={styles.NoActiveTargetContainer}>
      <CustomImage source={images.no_active_target} style={styles.NoActiveTargetIcon} />
      {hasExpiredTargets ? <ViewExpiredTargets /> : null}
    </View>
  )
}

const ActiveTargets = ({ activeTargets = [], hasExpiredTargets, styles }) => {

  const navigation = useNavigation()
  const store = useStores()

  const onActiveTargetPress = useRef((target: any) => {
    trackEventCleverTap(TRACK_EVENTS.TARGET_TILE_CLICKED, store.AuthStore, {
      targetId: target.targetId
    })
    navigation.navigate('PersonalisedTargetDetails', { targetId: target.targetId })
  }).current

  const ActiveTargetList = () => (
    <>
      {activeTargets?.map((target) => (
        <CustomTouchableOpacity key={`active-target-${target.targetId}`} onPress={() => onActiveTargetPress(target)}>
          <PersonalisedTargetSummaryActiveTargetItem targetData={target} />
        </CustomTouchableOpacity>
      ))}
    </>
  )

  return (
    <View style={styles.ActiveTargetsContainer}>
      <ActiveTargetList />
      {hasExpiredTargets ? <ViewExpiredTargets /> : null}
    </View>
  )
}

const ViewAllClaims = () => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onViewAllClaimsPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL_CLAIMS_CLICKED, store.AuthStore)
    navigation.navigate('PersonalisedTargetsRecentClaims')
  }).current

  return (
    <View style={styles.ViewClaimContainer}>
      <CustomTouchableOpacity onPress={onViewAllClaimsPress} style={styles.ViewClaimButton}>
        <CustomText style={styles.ViewClaimText}>{translate('personalisedTarget.viewAllClaims')}</CustomText>
        <Icon name={'more-arrow'} size={10} color={isDark ? colors.palette.white : colors.palette.black} />
      </CustomTouchableOpacity>
    </View>
  )
}

export const PersonalisedTargetSummary: React.FunctionComponent<TargetSummaryScreenProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { activeTargets, hasExpiredTargets, totalWinningAmount, recentClaimsSummary } = store.PersonalisedTargetStore
  const hasActiveTargets = !!activeTargets?.length

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const getTargetSummaryData = async (isRefreshing = false) => {
    const setLoader = isRefreshing ? setRefreshing : setLoading
    setLoader(true)
    await store.PersonalisedTargetStore.fetchUserTargetSummary()
    await store.PersonalisedTargetStore.fetchRecentClaims(false, true)
    setLoader(false)
  }

  const onRefresh = useRef(() => getTargetSummaryData(true)).current

  useEffect(() => {
    getTargetSummaryData()
  }, [])

  const data = useMemo(() => {
    const list = [{ type: RENDER_ITEM_TYPE.TARGET_SUMMARY_STATS }]
    if (hasActiveTargets) {
      list.push({ type: RENDER_ITEM_TYPE.ACTIVE_TARGETS })
    } else {
      list.push({ type: RENDER_ITEM_TYPE.NO_ACTIVE_TARGETS })
    }
    if (recentClaimsSummary.length) {
      list.push({ type: RENDER_ITEM_TYPE.RECENT_CLAIMS_HEADER })
      list.push(...recentClaimsSummary)
      list.push({ type: RENDER_ITEM_TYPE.VIEW_ALL_CLAIMS })
    } else {
      list.push({ type: RENDER_ITEM_TYPE.RECENT_CLAIMS_EMPTY_LIST })
    }
    return list
  }, [recentClaimsSummary, totalWinningAmount])

  const listKeyExtractor = useRef((_, index) => `target-summary-${index}`).current

  const renderItem = ({ item }) => {
    switch (item.type) {
      case RENDER_ITEM_TYPE.TARGET_SUMMARY_STATS:
        return <PersonalisedTargetSummaryStats totalWinningAmount={totalWinningAmount} />
      case RENDER_ITEM_TYPE.NO_ACTIVE_TARGETS:
        return <NoActiveTargets styles={styles} hasExpiredTargets={hasExpiredTargets} />
      case RENDER_ITEM_TYPE.ACTIVE_TARGETS:
        return <ActiveTargets activeTargets={activeTargets} hasExpiredTargets={hasExpiredTargets} styles={styles} />
      case RENDER_ITEM_TYPE.RECENT_CLAIMS_EMPTY_LIST:
        return <EmptyListItem styles={styles} />
      case RENDER_ITEM_TYPE.RECENT_CLAIMS_HEADER:
        return <PersonalisedTargetRecentClaimHeader />
      case RENDER_ITEM_TYPE.VIEW_ALL_CLAIMS:
        return <ViewAllClaims />
      default:
        return <PersonalisedTargetClaimedDetailItem {...item} />
    }
  }

  return (
    <CustomImageBackground style={styles.Container} source={images.target_summary_bg}>
      <ScreenHeader title={'Your Targets'} containerStyle={styles.HeaderStyle} />
      <CustomFlashList
        keyExtractor={listKeyExtractor}
        stickyHeaderIndices={[2]}
        data={data}
        isRefreshing={isRefreshing}
        renderItem={renderItem}
        onRefresh={onRefresh}
        isLoading={!isRefreshing && isLoading}
        refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} />}
      />
    </CustomImageBackground>
  )
})
