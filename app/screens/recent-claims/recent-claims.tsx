import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import Trophy from './assets/trophy.svg'
import { makeStyles } from './recent-claims.styles'
import { translate } from '@translate'
import { ClaimedDetailItem } from './components/claimed-detail-row/claimed-detail-row'
import { CLAIMS_INITIAL_PAGE_NUM, CLAIMS_LIMIT } from '@constants'
import { RecentClaimsFilterModal } from '../recent-claims-filter-modal'

interface RecentClaimsProps {}

export const RecentClaims: FunctionComponent<RecentClaimsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { recentClaims, isLoadingRecentClaims, totalClaims, clearClaimsFilters, recentClaimsFiltersEdited } = store.PersonalisedTargetStore

  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [pageNum, setPageNum] = useState(CLAIMS_INITIAL_PAGE_NUM)
  const [showAllFilters, setShowAllFilters] = useState(false)

  useEffect(() => {
    store.PersonalisedTargetStore.fetchRecentClaims(recentClaimsFiltersEdited, CLAIMS_INITIAL_PAGE_NUM)
    return () => {
      clearClaimsFilters()
    }
  }, [])

  const setPageToInitialNum = () => {
    if (pageNum !== CLAIMS_INITIAL_PAGE_NUM) {
      setPageNum(CLAIMS_INITIAL_PAGE_NUM)
    }
  }
  useEffect(() => {
    if (isLoadingRecentClaims) return
    if (pageRefresh) {
      setPageToInitialNum()
      ;(async () => {
        await store.PersonalisedTargetStore.fetchRecentClaims(recentClaimsFiltersEdited, CLAIMS_INITIAL_PAGE_NUM)
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])

  const onViewAllFiltersPress = useRef(() => {
    setShowAllFilters(true)
  }).current

  const onHideAllFilters = useRef(() => {
    setShowAllFilters(false)
  }).current

  const onEndReached = async () => {
    if (isRefreshingFromBottom || totalClaims <= CLAIMS_LIMIT * (pageNum + 1)) return
    setIsRefreshingFromBottom(true)
    await store.PersonalisedTargetStore.fetchRecentClaims(recentClaimsFiltersEdited, pageNum + 1)
    setIsRefreshingFromBottom(false)
    setPageNum(pageNum + 1)
  }

  const renderItem = useRef(({ item }) => <ClaimedDetailItem {...item} />).current

  const ListHeader = () => {
    return (
      <>
        <View style={styles.Header}>
        <View style={styles.LeftContainer}>
          <Trophy width={12} height={13} />
          <CustomText style={styles.Heading}>{translate('personalisedTarget.completedTarget')}</CustomText>
        </View>
        <View style={styles.RightContainer}>
          <CustomImage source={images['image_money']} style={styles.ImageIcon} />
          <CustomText style={styles.Heading}>Prize</CustomText>
        </View>
        </View>
      </>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'Recent Claims'}
        titleColor={colors.headerTitleColor}
        isModal={false}
      />
      <View style={styles.InnerContainer}>
        <CustomTouchableOpacity onPress={onViewAllFiltersPress} style={styles.FilterIconContainer}>
            <CustomImage source={images['filter_icon']} tintColor={ colors.palette.greyA6A } style={styles.FilterIcon} resizeMode={'contain'} />
            <CustomText style={styles.FilterText}>Filter</CustomText>
          </CustomTouchableOpacity>
          {
            isLoadingRecentClaims && recentClaims?.length === 0
              ? <LoadProgress visible={true} /> : (
                <>
                  {
                    recentClaims && recentClaims.length > 0 ? (
                      <FlatList
                        keyExtractor={(item, index) => `${item.targetName}${index}`}
                        data={recentClaims}
                        renderItem={renderItem}
                        refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
                        onEndReachedThreshold={0.2}
                        onEndReached={onEndReached}
                        ListHeaderComponent={<ListHeader/>}
                      />
                    ) : (
                      <GenericErrorLottie
                        detail={translate(`emptyStateMessages.noClaimedTargets`)}
                        lottieSource={images['image_no_results']}
                        isLottie={false}
                        isImage={true}
                      />
                    )
                  }
                </>
              )
          }
      </View>
      <RecentClaimsFilterModal isVisible={showAllFilters} onModalClose={onHideAllFilters} />
    </View>
  )
})
