import React, { FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

import { PersonalisedTargetClaimedDetailItem } from './components/personalised-targets-recent-claims-claimed-detail-row/personalised-targets-recent-claims-claimed-detail-row'
import { PersonalisedTargetsRecentClaimsFilterModal } from '../personalised-targets-recent-claims-filter-modal'
import { PersonalisedTargetRecentClaimHeader } from '../personalised-target-summary/components/personalised-target-summary-recent-claims-header/personalised-target-summary-recent-claims-header'

import { makeStyles } from './personalised-targets-recent-claims.styles'
import { getImage } from '@assets'

interface PersonalisedTargetsRecentClaimsProps { }

export const PersonalisedTargetsRecentClaims: FunctionComponent<PersonalisedTargetsRecentClaimsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { recentClaims, isFilterModalVisible } = store.PersonalisedTargetStore

  const [isLoadingMore, setLoadingMore] = useState(false)
  const [isLoading, setLoading] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)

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

  const onViewAllFiltersPress = useRef(() => store.PersonalisedTargetStore.setIsFilterModalVisible(true)).current

  const onHideAllFilters = useRef(() => store.PersonalisedTargetStore.setIsFilterModalVisible(false)).current

  const onEndReached = useRef(() => getRecentClaimsData(false, true)).current

  const onApplyFilter = useRef(() => getRecentClaimsData(false, false)).current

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

  const ListFooterComponent = useRef(() => <View style={styles.ListFooter} />).current

  const renderItem = useCallback(({ item }) => item.isHeader ? <PersonalisedTargetRecentClaimHeader showMainTitle={false} /> : <PersonalisedTargetClaimedDetailItem {...item} />, [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Recent Claims'} />
      <View style={styles.InnerContainer}>

        <CustomTouchableOpacity onPress={onViewAllFiltersPress} style={styles.FilterIconContainer}>
          <CustomImage source={getImage('filter_icon')} tintColor={colors.palette.greyA6A} style={styles.FilterIcon} resizeMode={'contain'} />
          <CustomText style={styles.FilterText}>{translate('personalisedTarget.filter')}</CustomText>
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
      <PersonalisedTargetsRecentClaimsFilterModal
        isVisible={isFilterModalVisible}
        onModalClose={onHideAllFilters}
        isLoading={isLoading}
        onApplyFilter={onApplyFilter}
      />
    </View>
  )
})
