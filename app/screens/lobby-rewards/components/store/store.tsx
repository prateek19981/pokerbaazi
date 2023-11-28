import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, ActivityIndicator, FlatList, ImageBackground } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  LoadProgress,
} from '@components'
import { CaptureShot, convertNumberToCommasKLC, Device, images, RNShare } from '@utils'
import { TabNames } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { ErrorHandler } from '@services'
import { translate } from '@translate'

import { FilterButtons } from '../filter-buttons/filter-buttons'
import TopArrow from '../status-benefits/assets/top-arrow.svg'

import { styles } from '../store/store.styles'

export interface StoreProps {
  onClaim: (modalData, modalType) => void
  activeTab: string,
  onRefresh: (triggerFunc) => void,
  isRefreshing: boolean
}

const ITEM_HEIGHT = 94
const screenId = 'RewardsStore'

/**
 * Describe your component here
 */
export const Store: React.FunctionComponent<StoreProps> = observer((props) => {
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const claimButtonRef = useRef<View>(null)
  const viewShotRef = useRef(null)
  const filterRef = useRef({ selectedFilter: 'all' }).current

  const { onClaim, activeTab, onRefresh, isRefreshing } = props
  const rootStore = useStores()

  const { fetchRewardsStoreProducts, rewardsStoreProducts, totalRecords, fetchRewardsStoreCategories, rewardsStoreCategories, statusBenefitData, isStoreVisited } = rootStore.MyRewardStore

  useEffect(() => {
    if (activeTab === TabNames.STORE && !isStoreVisited) {
      (async () => {
        setIsLoading(true)
        await fetchRewardsStoreProducts(screenId, filterRef.selectedFilter, 0)
        await fetchRewardsStoreCategories(screenId)
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === TabNames.STORE && isRefreshing) {
      onRefresh(() => fetchRewardsStoreProducts(screenId, filterRef.selectedFilter, 0, isRefreshing))
    }
  }, [isRefreshing])

  const onEndReached = async () => {
    if (isScrollLoading || isRefreshing || isLoading) return
    if (totalRecords['totalStoreProducts'] > rewardsStoreProducts.length) {
      setIsScrollLoading(true)
      await fetchRewardsStoreProducts(screenId, filterRef.selectedFilter, 1, true)
      setIsScrollLoading(false)
    }
  }

  const getDataFilter = async (selectedFilter) => {
    setIsLoading(true)
    await fetchRewardsStoreProducts(screenId, selectedFilter, 0, true)
    filterRef.selectedFilter = selectedFilter
    setIsLoading(false)
  }

  const onShare = useRef(async (item: any) => {
    claimButtonRef.current.setNativeProps({ opacity: 0 })
    viewShotRef.current.capture().then(uri => {
      claimButtonRef.current.setNativeProps({ opacity: 1 })
      const options = {
        title: 'PokerBaazi.com',
        url: Device.isAndroid ? 'file://' + uri : uri,
        type: 'image/jpeg',
        message: item.shareableMessage
      }
      RNShare.open(options)
        .then(() => {})
        .catch(err => { ErrorHandler.log(`CaptureShot error : ${err}`) })
    }).catch(err => {
      ErrorHandler.log("Store onShare Error", err)
    })
  }).current

  const renderItem = useCallback(({ item }) => {
    const claimButtonState = !(statusBenefitData && statusBenefitData.data && statusBenefitData.data.diamondBalance ? item.diamondsRequired <= statusBenefitData.data.diamondBalance : false)
    return (
      <CaptureShot.ViewShot ref={viewShotRef} options={{ format: "jpg", quality: 0.9 }}>
        <CardView style={styles.CardViewContainer}>
          <ImageBackground resizeMode={'stretch'} source={{ uri: item.backgroundImage3x }} style={styles.BackgroundImage}>
            <CustomTouchableOpacity style={styles.TopArrow} onPress={() => onShare(item)}>
              <TopArrow width={18} height={16} />
            </CustomTouchableOpacity>
            <View style={styles.RewardsDetailsContainer}>
              <View style={styles.ProductImageContainer}>
                <CustomImage resizeMode={'contain'} source={{ uri: item.image3x }} style={styles.ProductImage} />
              </View>
              <CustomText style={[styles.ProductText1, { color: item.titleTextColor }]}>{item.title}</CustomText>
              <CustomText style={[styles.ProductText2, { color: item.subTitleTextColor }]}>{item.subTitle}</CustomText>
            </View>
            <View style={styles.ButtonContainer} ref={claimButtonRef}>
              <View style={[styles.RewardsPointsButton, { backgroundColor: item.diamondBtnBgColor }]}>
                <CustomImage source={images['image_diamond_reward_icon']} style={styles.RewardDiamondIcon} />
                <CustomText style={[styles.ProductPointsText, { color: item.diamondBtnTextColor }]}>{item.diamondsRequired}</CustomText>
              </View>
              <CardView style={[styles.ClaimButton, { backgroundColor: claimButtonState ? colors.palette.white48 : item.claimBtnBgColor }]} onPress={() => onClaim(item, item.rewardDeliveryType.toLowerCase())} isTouchable={true} disabled={claimButtonState}>
                <CustomText style={[styles.ClaimButtonText, { color: item.claimBtnTextColor }]}>Claim</CustomText>
              </CardView>
            </View>
          </ImageBackground>
        </CardView>
      </CaptureShot.ViewShot>
    )
  }, [statusBenefitData.data?.diamondBalance])

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noDataAvailableGenericText`)}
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
      <View style={styles.RewardsHeadingContainer}>
        <View>
          <CustomText style={styles.RewardsText1}>Reward Store</CustomText>
          <CustomText style={styles.RewardsText2}>Use Diamonds to claim exciting rewards.</CustomText>
        </View>
        <View style={styles.RewardsPointsContainer}>
          <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
          <CustomText style={styles.RewardsPointsText}>{convertNumberToCommasKLC(statusBenefitData.data ? statusBenefitData.data?.diamondBalance : 0)}</CustomText>
        </View>
      </View>
      <View style={styles.FilterButtons}>
        <FilterButtons filters={rewardsStoreCategories} setDataFilter={getDataFilter} />
      </View>
      {isLoading ? <LoadProgress visible={true}/> : <FlatList
        maxToRenderPerBatch={3}
        keyExtractor={(item) => `feature-products-${item.productId}`}
        contentContainerStyle={styles.ListContentContainer}
        style={styles.ListContainer}
        data={rewardsStoreProducts}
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
