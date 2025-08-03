import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import {
  BottomSheetDialogProps,
  CustomFastText,
  CustomImage,
  CustomImageSource,
  FTDBonusTileView,
  LoadProgress,
  TinyCarouselReanimated
} from '@components'
import { animateTiming, APP_REVIEW_MODULES, AppReview, convertNumberToCommasKLC, Device } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { HEADER_HEIGHT } from '@constants'

import { CashBalanceSection, Loader, OtherBalanceSection, OthersSection, PendingBonusSection, TDSApplicableItem } from '../components'

import { makeStyles } from './cashier-main.styles'
import BottomSheet, { BottomSheetFlatList, BottomSheetFlatListMethods } from '@gorhom/bottom-sheet'
import { LoaderOthers } from '../components/loader/loader-others'
import { CASHIER_LOADING_SECTIONS, CASHIER_SECTIONS } from '../constants'
import { getImage } from '@assets'
import { ReKycNudge } from '../components/re-kyc-nudge/re-kyc-nudge'
import { CashbackSavingsNudge } from '../components/cashback-savings-nudge/cashback-savings-nudge'

export const CashierMain: React.FC = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { ftdBonus } = store.UserStore
  const { isAmountTransferred } = store.WithDrawStore
  const { cashierBanners } = store.AppConfigStore
  const { totalBalance, commission, winAmount } = store.CashierStore
  const aicMember = store.AICStore.aicMemberData?.aicMember
  const totalCashbackSavingsConfig = store.AppStaticConfigStore.cashierConfig?.totalCashbackSavings
  const isTotalCashbackSavingsNudgeEnabled = !!totalCashbackSavingsConfig?.isTotalCashbackSavingsEnabled
  const { isMembershipNearExpiry, aicMemberData } = store.AICStore

  const showFtdTile = !ftdBonus.ftdStatus && store.AppStaticConfigStore.cashierConfig.showFTDBanner

  const [total, setTotal] = useState(totalBalance)
  const [rewards, setRewards] = useState(commission)
  const [withdrawable, setWithdrawable] = useState(winAmount)
  const [rewardsTransferInProgress, setRewardsTransferInProgress] = useState(false)
  const [rewardsTransferSuccess, setRewardsTransferSuccess] = useState(false)

  const [isLoading, setLoading] = useState(true)
  const [isWithdrawDataLoading, setIsWithdrawDataLoading] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)

  const isInitialDataFetched = useRef(false)

  const ftdAnimatedValue = useSharedValue(0, true)
  const scrollY = useSharedValue(0, true)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const bottomSheetFlatListRef = useRef<BottomSheetFlatListMethods>(null)

  const initCashierInfo = useCallback(async () => {
    await store.UserStore.getCashierRelatedData()
    await store.CashierStore.getCashierData(false)
    if (isTotalCashbackSavingsNudgeEnabled) {
      await store.CashierStore.fetchTotalCashbackSavings()
    }
    if (store.AppStaticConfigStore.cashierConfig.showFTDBanner) {
      store.UserStore.getProfileDetails('Cashier', ['ftd_details'])
    }
    store.UserStore.getActivePromotions('Wallet', { aic_member_data: true })
    store.CashierStore.getPendingBonus(false)
    setLoading(false)
    setWithdrawable(store.CashierStore.winAmount)
    setTotal(store.CashierStore.totalBalance)
    setRewards(store.CashierStore.commission)
    setRewardsTransferSuccess(false)
    setRewardsTransferInProgress(false)
  }, [])

  const openBottomSheet = useRef((header: string, message: string, imageSource: CustomImageSource | null = null) => {
    const dynamicValues = {
      header: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { __DAILY_CLAIM_PRACTICE_CHIPS__: store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    const data: BottomSheetDialogProps = { header, message, imageSource, dynamicValues, children: null, enableDynamicSizing: true }
    store.ToasterStore.showBottomSheetDialog(data)
  }).current

  const openWithdrawableModal = useCallback(() => {
    openBottomSheet(
      'cashier.winnings',
      'cashier.withdrawableBalanceInfoMessage',
      getImage(isDark ? 'image_withdrawable_balance_dark' : 'image_withdrawable_balance')
    )
  }, [isDark])

  const openDepositModal = useCallback(() => {
    openBottomSheet(
      'cashier.depositCash',
      'cashier.depositBalanceInfoMessage',
      getImage(isDark ? 'image_unused_balance_dark' : 'image_unused_balance')
    )
  }, [isDark])

  const openPracticeChipsModal = useCallback(() => {
    openBottomSheet(
      'cashier.practiceChipInfoHeader',
      'cashier.practiceChipInfoMessage',
      getImage(isDark ? 'image_practice_chips_dark' : 'image_practice_chips')
    )
  }, [isDark])

  const openLockedAmountModal = useCallback(() => {
    openBottomSheet(
      'cashier.lockedAmountInfoHeader',
      'cashier.lockedAmountInfoMessage',
      getImage(isDark ? 'image_locked_balance_dark' : 'image_locked_balance')
    )
  }, [isDark])

  const openLockedBonusModal = useCallback(() => {
    openBottomSheet(
      'cashier.lockedFtdBonusInfoHeader',
      'cashier.lockedFtdBonusInfoMessage',
      getImage(isDark ? 'image_releasable_balance_dark' : 'image_releasable_balance')
    )
  }, [isDark])

  const openCommissionAmountModal = useCallback(() => {
    openBottomSheet(
      'cashier.commissionInfoHeader',
      'cashier.commissionInfoMessage',
      getImage(isDark ? 'image_rewards_balance_dark' : 'image_rewards_balance')
    )
  }, [isDark])

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await initCashierInfo()
    setRefreshing(false)
  }).current

  const ftdAnimatedStyle = useAnimatedStyle(() => ({
    height: ftdAnimatedValue.value * 104,
    marginBottom: ftdAnimatedValue.value * 20,
    marginTop: ftdAnimatedValue.value * 8,
    opacity: ftdAnimatedValue.value
  }))

  const totalBalanceStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 1], [0, 1], Extrapolation.CLAMP)
  }))

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(scrollY.value, [0, 1], [Device.screenWidth / 2 - 65, 0], Extrapolation.CLAMP) }]
  }))

  useFocusEffect(
    useCallback(() => {
      ;(async (): Promise<void> => {
        !isInitialDataFetched.current && setLoading(true)
        await initCashierInfo()
        isInitialDataFetched.current = true
      })()
    }, [])
  )

  useEffect(() => {
    animateTiming(ftdAnimatedValue, showFtdTile ? 1 : 0, { delay: 1000, duration: 500 })
  }, [showFtdTile])

  useEffect(() => {
    if (isAmountTransferred) {
      AppReview.reviewApp(APP_REVIEW_MODULES.CASHIER_TRANSFER_WINNINGS)
      setRewardsTransferSuccess(true)
      store.WithDrawStore.toggleTransferSuccessModal(false, true)
    }
  }, [isAmountTransferred])

  const CashierHeader = useMemo(
    () => (
      <View style={styles.Header}>
        <Animated.View style={[styles.Flex, titleStyle]}>
          <CustomImage style={styles.HeaderIcon} source={getImage('image_cashier_wallet')} />
          <CustomFastText style={styles.HeaderTitle}>{translate('cashier.title')}</CustomFastText>
        </Animated.View>
        <Animated.View style={totalBalanceStyle}>
          <CustomFastText style={styles.TotalBalance}>
            {`${translate('common.rupee')} ${convertNumberToCommasKLC(total, false, true)}`}
          </CustomFastText>
        </Animated.View>
      </View>
    ),
    [isDark, total]
  )

  const snapPoints = useMemo(() => {
    let height = commission >= 1 ? 380 : 240
    if (aicMember && (isMembershipNearExpiry || aicMemberData?.isPowerActive)) height += 52
    return [Device.screenHeight - (height + HEADER_HEIGHT), Device.screenHeight - HEADER_HEIGHT]
  }, [commission, aicMember, isMembershipNearExpiry, aicMemberData])

  const renderItem = useCallback(
    ({ item }) => {
      switch (item) {
        case 'BANNERS':
          return cashierBanners?.length
            ? (
              <TinyCarouselReanimated
                items={cashierBanners}
                from={'CashierMain'}
                showHowToPlay={false}
                showLb={false}
                paginationStyle={styles.PaginationStyle}
              />
            )
            : null
        case 'RE_KYC':
          return <ReKycNudge />
        case 'FTD':
          return (
            <Animated.View style={ftdAnimatedStyle}>
              <FTDBonusTileView />
            </Animated.View>
          )
        case 'PENDING_BONUS':
          return <PendingBonusSection />
        case 'CASHBACK_SAVINGS':
          return (
            <CashbackSavingsNudge />
          )
        case 'OTHER_BALANCE':
          return (
            <OtherBalanceSection
              openLockedAmountModal={openLockedAmountModal}
              openLockedBonusModal={openLockedBonusModal}
              openPracticeChipsModal={openPracticeChipsModal}
            />
          )
        case 'OTHER_SECTION':
          return <OthersSection />
        case 'FOOTER_IMAGE':
          return <CustomImage source={getImage('image_cashier_footer')} style={styles.FooterImage} />
        case 'TDS_APPLICABLE':
          return <TDSApplicableItem />
        case 'LOADING':
          return <LoaderOthers />
        default:
          return null
      }
    },
    [cashierBanners]
  )

  const onAnimate = useRef((_: number, toIndex: number) => {
    if (toIndex === 0) {
      bottomSheetFlatListRef.current?.scrollToOffset({ offset: 0, animated: true })
    }
  }).current

  return (
    <View style={styles.Container}>
      {CashierHeader}
      <View style={styles.ContentContainer}>
        {isLoading && !isRefreshing
          ? (
            <Loader />
          )
          : (
            <CashBalanceSection
              total={total}
              withdrawable={withdrawable}
              rewards={rewards}
              rewardsTransferSuccess={rewardsTransferSuccess}
              rewardsTransferInProgress={rewardsTransferInProgress}
              isRefreshing={isRefreshing}
              onRefresh={onRefresh}
              openDepositModal={openDepositModal}
              openWithdrawableModal={openWithdrawableModal}
              openCommissionAmountModal={openCommissionAmountModal}
              setRewardsTransferInProgress={setRewardsTransferInProgress}
              setTotal={setTotal}
              setRewards={setRewards}
              setWithdrawable={setWithdrawable}
              setRewardsTransferSuccess={setRewardsTransferSuccess}
              setIsWithdrawDataLoading={setIsWithdrawDataLoading}
            />
          )}
        <BottomSheet
          snapPoints={snapPoints}
          animatedIndex={scrollY}
          handleIndicatorStyle={styles.HandleIndicatorStyle}
          ref={bottomSheetRef}
          onAnimate={onAnimate}
          // ⚠️ Known Issue: When the FlatList content changes,
          // the BottomSheet may momentarily close and due to a conflict with enableDynamicSizing={true},
          // it causes sheet to abruptly collapse or flicker.
          // https://github.com/gorhom/react-native-bottom-sheet/issues/2068
          enableDynamicSizing={false}
        >
          <BottomSheetFlatList
            ref={bottomSheetFlatListRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.BottomSheetListContentContainerStyle}
            renderItem={renderItem}
            data={isLoading && !isRefreshing ? CASHIER_LOADING_SECTIONS : CASHIER_SECTIONS}
            scrollEnabled={true}
          />
        </BottomSheet>
        {isWithdrawDataLoading && <LoadProgress visible={true} containerStyle={styles.LoaderContainer} />}
      </View>
    </View>
  )
})
