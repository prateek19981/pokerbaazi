import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

import Trophy from './assets/trophy.svg'
import { ClaimedDetailItem } from './components/claimed-detail-row/claimed-detail-row'
import { RecentClaimsFilterModal } from '../recent-claims-filter-modal'

import { makeStyles } from './recent-claims.styles'

interface RecentClaimsProps {}

export const RecentClaims: FunctionComponent<RecentClaimsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { recentClaims } = store.PersonalisedTargetStore

  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isLoading, setLoading] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)
  const [showAllFilters, setShowAllFilters] = useState(false)

  const data = useMemo(() => {
    if (recentClaims.length) {
      return [{ isHeader: true }, ...recentClaims]
    } else {
      return []
    }
  }, [recentClaims])

  const getRecentClaimsData = async (isRefreshing, isLoadingMore) => {
    const setLoader = isRefreshing ? setRefreshing : isLoadingMore ? setLoadingMore : setLoading
    setLoader(true)
    await store.PersonalisedTargetStore.fetchRecentClaims(isLoadingMore, false)
    setLoader(false)
  }

  useEffect(() => {
    getRecentClaimsData(false, false)

    return () => {
      store.PersonalisedTargetStore.clearClaimsFilters()
    }
  }, [])

  const onRefresh = useRef(() => getRecentClaimsData(true, false)).current

  const onViewAllFiltersPress = useRef(() => setShowAllFilters(true)).current

  const onHideAllFilters = useRef(() => setShowAllFilters(false)).current

  const onEndReached = useRef(() => getRecentClaimsData(false, true)).current

  const onApplyFilter = useRef(() => getRecentClaimsData(false, false)).current

  const ListHeaderComponent = useCallback(() => {
    return (
      <View style={styles.ListHeaderContainer}>
        <View style={styles.LeftContainer}>
          <Trophy width={12} height={13} />
          <CustomText style={styles.ListHeader}>{translate('personalisedTarget.completedTarget')}</CustomText>
        </View>
        <View style={styles.RightContainer}>
          <CustomImage source={images.image_money} style={styles.ImageIcon} />
          <CustomText style={styles.ListHeader}>{translate('personalisedTarget.prize')}</CustomText>
        </View>
      </View>
    )
  }, [isDark])

  const ListEmptyComponent = useRef(() => {
    return (
      <GenericErrorLottie
        detail={translate(`emptyStateMessages.noClaimedTargets`)}
        lottieSource={images.image_no_results}
        isLottie={false}
        isImage={true}
      />
    )
  }).current

  const ListFooterComponent = useRef(() => <View style={styles.ListFooter}/>).current

  const renderItem = useCallback(({ item }) => item.isHeader ? <ListHeaderComponent /> : <ClaimedDetailItem {...item} />, [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Recent Claims'} />
      <View style={styles.InnerContainer}>

        <CustomTouchableOpacity onPress={onViewAllFiltersPress} style={styles.FilterIconContainer}>
          <CustomImage source={images.filter_icon} tintColor={colors.palette.greyA6A} style={styles.FilterIcon} resizeMode={'contain'} />
          <CustomText style={styles.FilterText}>Filter</CustomText>
        </CustomTouchableOpacity>

        <CustomFlashList
          keyExtractor={(item, index) => `${item.targetName}${index}`}
          data={data}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
          onEndReachedThreshold={0.2}
          onEndReached={onEndReached}
          ListEmptyComponent={ListEmptyComponent}
          ListFooterComponent={ListFooterComponent}
          isLoading={isLoading && !isRefreshing && !isLoadingMore}
          stickyHeaderIndices={[0]}
          extraData={isDark}
        />
      </View>
      <RecentClaimsFilterModal
        isVisible={showAllFilters}
        onModalClose={onHideAllFilters}
        isLoading={isLoading}
        onApplyFilter={onApplyFilter}
      />
    </View>
  )
})
