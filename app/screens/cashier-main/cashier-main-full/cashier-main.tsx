import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View, ViewStyle } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import {
  AnimatedNumber,
  BottomSheetDialogProps,
  CardView,
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomLottieView,
  CustomPressable,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  FTDBonusTileView,
  HEADER_HEIGHT,
  Icon,
  ReanimatedCustomImage,
  TinyCarouselReanimated,
} from '@components'
import {
  animateTiming,
  APP_REVIEW_MODULES,
  AppReview,
  convertNumberToCommasKLC,
  DATE_FORMAT,
  delay,
  Device,
  getDateDifferenceWithInputFormat,
  images,
  TIME_HANDS,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTap,
} from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { DIALOG_STATE, SnackbarStatus } from '@constants'
import { useTheme } from '@theme'
import { config } from '@config'

import { CashierBalanceItem, CashierOtherItem, CashierSectionHeader, Loader } from '../components'

import CoinEnquiry from '../assets/other-sections/coin-enquiry.svg'
import MyTransactionIcon from '../assets/other-sections/my-transactions.svg'
import OffersIcon from '../assets/other-sections/offers.svg'
import ResponsibleGamingIcon from '../assets/other-sections/responsible-gaming.svg'
import TdsIcon from '../assets/other-sections/tds-certificate.svg'
import RedeemIcon from '../assets/other-sections/redeem.svg'
import ReferralIcon from '../assets/other-sections/referral.svg'
import AccountSecurity from '../assets/other-sections/account-security.svg'
import BonusEnquiry from '../assets/other-sections/bonus-enquiry.svg'
import FaqIcon from '../assets/other-sections/faq.svg'

import StarBlink from '../assets/star-blink.json'
import CoinAnimation from '../assets/coin-animation.json'
import LoaderDots from '../assets/loader-dots.json'

import { makeStyles } from './cashier-main.styles'
import BottomSheet, { BottomSheetFlatList, BottomSheetFlatListMethods } from '@gorhom/bottom-sheet'
import { ScrollView } from 'react-native-gesture-handler'
import { LoaderOthers } from '../components/loader/loader-others'

const TRANSFER_BUTTON_ANIMATION_DURATION = 1000
const NUMBER_ANIMATION_DURATION = 1000

export interface CashierMainFullProps {}

const otherSectionItems = [
  {
    title: translate('cashier.cashierTdsApplicableTitle'),
    description: translate('cashier.cashierTdsApplicableSubText'),
    icon: 'image_tds_applicable',
    Icon1: TdsIcon,
    navigateTo: 'TaxLedgerReset'
  },
  {
    title: translate('cashier.cashierFAQ'),
    description: translate('cashier.cashierFaqDescription'),
    icon: 'image_cashier_faq',
    Icon1: FaqIcon,
    navigateTo: 'BrowserView',
    options: {
      title: 'Helpdesk',
      uri: config.CASHIER_FAQ_MSITE,
      showHeader: true,
      showCross: true,
      avoidKeyboard: Device.isAndroid,
    },
  },
  {
    title: translate('cashier.cashierMyTransactionsTitle'),
    description: translate('cashier.cashierMyTransactionsSubText'),
    icon: 'image_transactions',
    Icon1: MyTransactionIcon,
    navigateTo: 'CashierTransactions'
  },
  {
    title: translate('cashier.ftdBonusTitle'),
    description: translate('cashier.ftdBonusSubText'),
    icon: 'image_bonus',
    Icon1: BonusEnquiry,
    navigateTo: 'FTDBonusDetails'
  },
  {
    title: translate('cashier.cashierOffersTitle'),
    description: translate('accountApi.cashierOffersSubText'),
    icon: 'image_offers',
    Icon1: OffersIcon,
    navigateTo: 'CashierOffers'
  },
  {
    title: translate('cashier.cashierCoinsEnquiryTitle'),
    description: translate('cashier.cashierCoinsEnquirySubText'),
    icon: 'image_coins_summary',
    Icon1: CoinEnquiry,
    navigateTo: 'CashierCoinsEnquiry'
  },
  {
    title: translate('cashier.cashierAccountSecurity'),
    description: translate('cashier.cashierAccountSecuritySubText'),
    icon: 'image_account_security',
    Icon1: AccountSecurity,
    navigateTo: 'DrawerAccountSecurity'
  },
  {
    title: translate('cashier.cashierResponsibleGamingTitle'),
    description: translate('cashier.cashierResponsibleGamingSubText'),
    icon: 'image_lock',
    Icon1: ResponsibleGamingIcon,
    navigateTo: 'ResponsibleGaming'
  },
  {
    title: translate('cashier.cashierTdsCertificateDownload'),
    description: translate('cashier.cashierTdsCertificateDownloadSubtext'),
    icon: 'image_tds_certificate',
    Icon1: TdsIcon,
    navigateTo: 'CashierTdsCertificate'
  },
  {
    title: translate('cashier.postSignupBonusCodeHeader'),
    description: translate('cashier.postSignupBonusCodeMsg'),
    icon: 'post_signup_bonus_icon',
    Icon1: ReferralIcon,
    navigateTo: 'PostSignupBonus'
  },
  {
    title: translate('cashier.cashierGiftCardTitle'),
    description: translate('cashier.cashierGiftCardSubText'),
    icon: 'image_redeem_gift_card',
    Icon1: RedeemIcon,
    navigateTo: 'CashierGiftCard'
  },
]

const CASHIER_SECTIONS = ['TDS_APPLICABLE', 'BANNERS', 'FTD', 'PENDING_BONUS', 'OTHER_BALANCE', 'OTHER_SECTION', 'FOOTER_IMAGE']
const CASHIER_LOADING_SECTIONS = ['LOADING']

const getTitle = (bonusType: string) => {
  switch (bonusType) {
    case 'ftd':
      return translate('cashier.ftd')
    case 'signup':
      return translate('cashier.signup')
    case 'voucher':
      return translate('cashier.voucher')
    default:
      return translate('cashier.bonus')
  }
}

const getBonusText = (bonusType: string) => {
  switch (bonusType) {
    case 'ftd':
      return { header: 'accountApi.ftdHeader', message: 'accountApi.ftdMessage' }
    case 'signup':
      return { header: 'accountApi.signupHeader', message: 'accountApi.signupMessage' }
    case 'voucher':
      return { header: 'accountApi.voucherHeader', message: 'accountApi.voucherMessage' }
    default: return { header: '', message: '' }
  }
}

const TransferSuccessButton = ({ onShow, onHide }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animationTimeline = useSharedValue(0, true)

  const backgroundStyle = useAnimatedStyle(() => {
    const visibility = interpolate(animationTimeline.value, [0, 1, 3, 4], [0, 1, 1, 0], Extrapolation.CLAMP)
    return {
      transform: [{ scale: visibility }],
      opacity: visibility
    } as ViewStyle
  })

  const imageStyle = useAnimatedStyle(() => {
    const visibility = interpolate(animationTimeline.value, [1, 2, 3, 4], [0, 1, 1, 0], Extrapolation.CLAMP)
    return {
      transform: [{ scale: visibility }],
      opacity: visibility
    }
  })

  useEffect(() => {
    (async () => {
      await animateTiming(animationTimeline, 2, { duration: TRANSFER_BUTTON_ANIMATION_DURATION, easing: Easing.linear })
      onShow()
      await animateTiming(animationTimeline, 4, { duration: TRANSFER_BUTTON_ANIMATION_DURATION, easing: Easing.linear })
      onHide()
    })()
  }, [])

  return (
    <Animated.View style={[styles.TransferButtonSuccessBackground, backgroundStyle]}>
      <ReanimatedCustomImage source={images.tick_green} style={[styles.TransferButtonSuccessImage, imageStyle]}/>
    </Animated.View>
  )
}

export const CashierMain: React.FunctionComponent<CashierMainFullProps> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { postSignupBonusCode, ftdBonus, isKycDone } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { isAmountTransferred } = store.WithDrawStore
  const { cashierBanners } = store.AppConfigStore

  const {
    isPracticeChipsClaimed,
    totalBalance,
    bonus,
    lockedAmount,
    commission,
    practiceChips,
    pendingBonuses,
    ftdBonusAmount,
    showBonusEnquiry,
    winAmount,
    depositAmount,
  } = store.CashierStore

  const { bonusExpiry = '', isBonusApplicable = false } = postSignupBonusCode
  const showFtdTile = !ftdBonus.ftdStatus && store.AppStaticConfigStore.cashierConfig.showFTDBanner

  const { fyTdsSettlementSummary } = store.CashierStore

  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  const [total, setTotal] = useState(totalBalance)
  const [rewards, setRewards] = useState(commission)
  const [withdrawable, setWithdrawable] = useState(winAmount)
  const [rewardsTransferInProgress, setRewardsTransferInProgress] = useState(false)
  const [rewardsTransferSuccess, setRewardsTransferSuccess] = useState(false)

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const isInitialDataFetched = useRef(false)
  const coinsLottieRef = useRef(null)

  const timer = bonusExpiry && isBonusApplicable ? getDateDifferenceWithInputFormat(bonusExpiry, null, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : 0
  const isPracticeChipsVisible = commission < 10 && totalBalance < 10
  const ftdAnimatedValue = useSharedValue(0, true)
  const scrollY = useSharedValue(0, true)
  const bottomSheetRef = useRef<BottomSheet>(null)
  const bottomSheetFlatListRef = useRef<BottomSheetFlatListMethods>(null)

  const initCashierInfo = useCallback(async () => {
    await store.UserStore.getCashierRelatedData()
    await store.CashierStore.getCashierData(false)
    if (store.AppStaticConfigStore.cashierConfig.showFTDBanner) {
      store.UserStore.getProfileDetails("Cashier", ['ftd_details'])
    }
    store.CashierStore.getPendingBonus(false)
    setLoading(false)
    setWithdrawable(store.CashierStore.winAmount)
    setTotal(store.CashierStore.totalBalance)
    setRewards(store.CashierStore.commission)
    setRewardsTransferSuccess(false)
    setRewardsTransferInProgress(false)
  }, [])

  const openDialog = useRef((header: string, message: string, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    const dynamicValues = {
      header: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    store.ToasterStore.showDialog({ status, header, message, note, buttons, dynamicValues })
  }).current

  const openBottomSheet = useRef((header: string, message: string, imageSource: CustomImageSource = null) => {
    const dynamicValues = {
      header: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    const data: BottomSheetDialogProps = { header, message, imageSource, dynamicValues, children: null, enableDynamicSizing: true }
    store.ToasterStore.showBottomSheetDialog(data)
  }).current

  const openWithdrawableModal = useCallback(() => {
    openBottomSheet('cashier.winnings', 'cashier.withdrawableBalanceInfoMessage', isDark ? images.image_withdrawable_balance_dark : images.image_withdrawable_balance)
  }, [isDark])

  const openDepositModal = useCallback(() => {
    openBottomSheet('cashier.depositCash', 'cashier.depositBalanceInfoMessage', isDark ? images.image_unused_balance_dark : images.image_unused_balance)
  }, [isDark])

  const openPracticeChipsModal = useCallback(() => {
    openBottomSheet('cashier.practiceChipInfoHeader', 'cashier.practiceChipInfoMessage', isDark ? images.image_practice_chips_dark : images.image_practice_chips)
  }, [isDark])

  const openLockedAmountModal = useCallback(() => {
    openBottomSheet('cashier.lockedAmountInfoHeader', 'cashier.lockedAmountInfoMessage', isDark ? images.image_locked_balance_dark : images.image_locked_balance)
  }, [isDark])

  const openLockedBonusModal = useCallback(() => {
    openBottomSheet('cashier.lockedFtdBonusInfoHeader', 'cashier.lockedFtdBonusInfoMessage', isDark ? images.image_releasable_balance_dark : images.image_releasable_balance)
  }, [isDark])

  const openCommissionAmountModal = useCallback(() => {
    openBottomSheet('cashier.commissionInfoHeader', 'cashier.commissionInfoMessage', isDark ? images.image_rewards_balance_dark : images.image_rewards_balance)
  }, [isDark])

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await initCashierInfo()
    setRefreshing(false)
  }).current

  const onNavigation = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'PROCEED' })
    navigation.navigate('DrawerKycWrapper')
  }).current

  const onAddCashPress = useRef((text: string, section: string) => {
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    navigation.navigate('CashierAddCash')
  }).current

  const onWithdrawPress = (isCommission = false, text: string, section: string) => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAW_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    if (isCommission) {
      navigation.navigate('CashierCommission', { fetchData: false })
    } else if (isKycDone) {
      navigation.navigate('CashierWithdrawFunds', { fetchData: false })
    } else {
      openDialog(
        'accountApi.kycPendingHeader',
        'accountApi.kycPendingMessage',
        null,
        DIALOG_STATE.FAILURE,
        [
          {
            actionText: 'PROCEED',
            action: onNavigation,
          },
          {
            actionText: 'CANCEL',
            action: () => trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'CANCEL' }),
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ],
      )
    }
  }

  const onTransferPress = useRef(async () => {
    setRewardsTransferInProgress(true)
    const result = await store.WithDrawStore.transferRewardsToWithdrawable()
    !result?.success && setRewardsTransferInProgress(false)
  }).current

  const onPendingBonusInfoIconPress = useRef((bonusType: string) => {
    const { header, message } = getBonusText(bonusType)
    if (header && message) openDialog(header, message)
  }).current

  const onBonusItemClaimPress = useRef((bonusItem: any) => {
    const { releaseDocument, aadharDigilockerUrl, releaseMessage, bonusType, digiLockerUrlError } = bonusItem
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      const { header } = getBonusText(bonusType)
      if (header) {
        store.ToasterStore.showDialog({
          status: DIALOG_STATE.REQUESTED,
          header: translate(header),
          message: releaseMessage,
          note: null,
          buttons: []
        }, {
          translate: false
        })
      }
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }).current

  const onTransactionNavigation = useRef(() => {
    navigation.navigate('CashierTransactions')
  }).current

  const onTransferSuccessShow = async () => {
    coinsLottieRef.current?.play(null, null, 2)
    setRewards(0)
    setRewardsTransferInProgress(false)
    await delay(750)
    setWithdrawable(winAmount + commission)
    setTotal(total + commission)
  }

  const onTransferSuccessHide = () => {
    setRewardsTransferSuccess(false)
  }

  const ftdAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: ftdAnimatedValue.value * 104,
      marginBottom: ftdAnimatedValue.value * 20,
      marginTop: ftdAnimatedValue.value * 8,
      opacity: ftdAnimatedValue.value,
    }
  })

  const totalBalanceStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    }
  })

  const titleStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: interpolate(scrollY.value, [0, 1], [(Device.screenWidth / 2 - 65), 0], Extrapolation.CLAMP) }
      ]
    }
  })

  useFocusEffect(
    useCallback(() => {
      (async () => {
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

  const CashBalanceSection = useMemo(() => {
    return (
      <ScrollView
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={Device.isIOS ? colors.palette.white : colors.palette.transparent}/>}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <View>
          <View style={styles.BalanceContainer} testID='total-amount'>
            <AnimatedNumber
              value={`${translate('common.rupee')} ${convertNumberToCommasKLC(total, false, true)}`}
              numberStyle={styles.TotalBalance}
              height={40}
              duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
              animateOnLoad={false}
            />
            <CustomTouchableOpacity
              hitSlop={{ top: 10, bottom: 20, left: 10, right: 10 }}
              onPress={onTransactionNavigation}
              style={styles.TransactionContainer}
            >
              <CustomFastText style={styles.Transactions}>{translate('cashier.myTransactions')}</CustomFastText>
              <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={16} />
            </CustomTouchableOpacity>
          </View>
          <View style={styles.BalanceCard}>
            <View style={styles.BalanceSubContainer}>
              <View style={styles.DepositContainer} testID='unused-balance'>
                <View testID='unused-balance-1'>
                  <CustomFastText style={styles.UnusedAmount}>{`${translate('common.rupee')} ${convertNumberToCommasKLC(depositAmount + bonus, false, true)}`}</CustomFastText>
                  <CustomTouchableOpacity style={styles.InfoContainer} onPress={openDepositModal}>
                    <CustomFastText style={styles.Desc}>Unused</CustomFastText>
                    <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                  </CustomTouchableOpacity>
                </View>

                <CustomPressable
                  testID="cashier-main-deposit-button"
                  animated={true}
                  onPress={() => onAddCashPress(translate('cashier.addCash'), 'Cash Balance Section')}
                  style={styles.DepositButton}
                >
                  <CustomImage source={images.image_deposit_arrow} height={20} width={20} resizeMode={'contain'} />
                  <CustomFastText style={styles.ButtonText}>{translate('cashier.addCash')}</CustomFastText>
                </CustomPressable>
              </View>

              <CustomImage source={images.divider} style={styles.Divider}/>

              <View style={styles.WithdrawContainer} testID='withdrawable-balance'>
                <View testID='withdrawable-balance-1'>
                  <View style={styles.Flex}>
                    <CustomFastText style={styles.UnusedAmount}>{`${translate('common.rupee')} `}</CustomFastText>
                    <AnimatedNumber
                      value={convertNumberToCommasKLC(withdrawable, false, true)}
                      numberStyle={styles.UnusedAmount}
                      decimalStyle={styles.DecimalCommaText}
                      height={20}
                      duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
                      animateOnLoad={false}
                    />
                  </View>
                  <CustomTouchableOpacity style={styles.InfoContainer} onPress={openWithdrawableModal}>
                    <CustomFastText style={styles.Desc}>Withdrawable</CustomFastText>
                    <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                  </CustomTouchableOpacity>
                </View>

                <CustomPressable
                  testID="cashier-main-withdraw-button"
                  animated={true}
                  onPress={() => onWithdrawPress(false, translate('cashier.withdraw'), 'Cash Balance Section')}
                  style={styles.WithdrawButton}
                >
                  <CustomImage source={images.image_withdraw_arrow} height={20} width={20} />
                  <CustomFastText style={styles.ButtonText}>{translate('cashier.withdraw')}</CustomFastText>
                </CustomPressable>
              </View>
            </View>

            {commission >= 1 ? (
              <View style={styles.RewardsContainer} testID='reward-balance'>
                <View style={styles.Rewards}>
                  <View style={styles.LeftRewards}>
                    <View style={styles.GiftImageContainer}>
                      <CustomImage source={images.image_rewards_gift} style={styles.GiftImage} height={45} width={45} />
                      {isFocused ? (
                        <>
                          <CustomLottieView style={styles.StarBlink} source={StarBlink} autoPlay={true} loop={true} speed={2} />
                          <CustomLottieView style={styles.StarBlinkLeft} source={StarBlink} autoPlay={true} loop={true} speed={1} />
                          <CustomLottieView style={styles.StarBlinkRight} source={StarBlink} autoPlay={true} loop={true} speed={1.5} />
                          {rewardsTransferSuccess ? (<CustomLottieView ref={coinsLottieRef} style={styles.CoinAnimation} source={CoinAnimation} autoPlay={false} speed={2} loop={false} />) : null}
                        </>
                      ) : null}
                    </View>
                    <View testID='rewards-balance-1'>
                      <View style={styles.Flex}>
                        <CustomFastText style={styles.UnusedAmount}>{`${translate('common.rupee')}`} </CustomFastText>
                        <AnimatedNumber
                          value={convertNumberToCommasKLC(rewards, false, true)}
                          numberStyle={styles.UnusedAmount}
                          height={20}
                          duration={rewardsTransferSuccess ? NUMBER_ANIMATION_DURATION : 0}
                          animateOnLoad={false}
                        />
                      </View>
                      <CustomTouchableOpacity style={styles.InfoContainer} onPress={openCommissionAmountModal}>
                        <CustomFastText style={styles.Desc}>Rewards</CustomFastText>
                        <Icon name={'info-icon-cashier'} size={11} color={colors.palette.greyA6A} />
                      </CustomTouchableOpacity>
                    </View>
                  </View>

                  <CustomPressable
                    testID='transfer-now-button'
                    style={[styles.TransferButton, (rewards < 1 && !rewardsTransferSuccess) ? styles.DisabledButton : null]}
                    onPress={onTransferPress}
                    disabled={rewards < 1}
                  >
                    {
                      rewardsTransferInProgress
                        ? <CustomLottieView source={LoaderDots} autoPlay={true} loop={true} style={styles.RewardsLoader} />
                        : <CustomFastText style={styles.TransferNow}>{translate(rewards ? 'cashier.transfer' : 'cashier.transferred')}</CustomFastText>
                    }
                    {rewardsTransferSuccess ? <TransferSuccessButton onShow={onTransferSuccessShow} onHide={onTransferSuccessHide}/> : null}
                  </CustomPressable>

                </View>
                <View style={styles.BottomBG}>
                  <CustomFastText style={styles.BottomText}>{translate('cashier.rewardsInfo')}</CustomFastText>
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>
    )
  }, [isDark, isFocused, total, depositAmount, bonus, withdrawable, commission, rewards, rewardsTransferSuccess, rewardsTransferInProgress, isRefreshing, isKycDone])

  const OtherBalanceSection = useMemo(() => {
    return (
      <CustomShadowedView>
        <View style={styles.OtherBalanceCardView}>
          {lockedAmount >= 1 ? (
            <CashierBalanceItem
              title={translate('cashier.lockedAmount')}
              actionButtonLabel={translate('cashier.detail')}
              value={lockedAmount}
              isRealMoney={true}
              onInfoIconPress={openLockedAmountModal}
              onActionButtonPress={() => navigation.navigate('LockedAmountDetail')}
              titlePng={'releasable_deposit'}
              icon={'ic_locked-amount'}
            />
          ) : null}
          {
            isPracticeChipsVisible ? (
              <CashierBalanceItem
                title={translate('cashier.practiceChips')}
                actionButtonLabel={translate('cashier.claim')}
                value={practiceChips}
                isRealMoney={false}
                onInfoIconPress={openPracticeChipsModal}
                onActionButtonPress={store.CashierStore.claimPracticeChips}
                isActionButtonDisabled={isPracticeChipsClaimed}
                icon={'ic_practice-chips'}
                containerStyle={lockedAmount >= 1 && styles.BorderTop}
              />
            ) : null
          }
          {ftdBonusAmount >= 1 ? (
            <CashierBalanceItem
              title={translate('cashier.ftdBonusAmount')}
              actionButtonLabel={translate('cashier.detail')}
              value={ftdBonusAmount}
              isRealMoney={true}
              onInfoIconPress={openLockedBonusModal}
              onActionButtonPress={() => navigation.navigate('FTDBonusDetails')}
              titlePng={'releasable_bonus'}
              icon={'ic_releasable-bonus'}
              containerStyle={(isPracticeChipsVisible || lockedAmount >= 1) && styles.BorderTop}
            />
          ) : null}
        </View>
      </CustomShadowedView>
    )
  }, [isDark, lockedAmount, practiceChips, ftdBonusAmount, isPracticeChipsVisible])

  const PendingBonusSection = useMemo(() => {

    if (!pendingBonuses.length) return null

    return (
      <>
        {
          pendingBonuses.map((bonusItem: any, index: number) => {
            if (bonusItem.amount) {
              return (
                <CardView style={styles.BonusCardView} key={`${bonusItem.title}-${index}`}>
                  <CashierBalanceItem
                    title={getTitle(bonusItem.bonusType)}
                    actionButtonLabel={translate('cashier.claim')}
                    value={`\u20B9${bonusItem.amount}`}
                    icon={'ic_ftd-Bonus'}
                    isRealMoney={false}
                    onInfoIconPress={() => { onPendingBonusInfoIconPress(bonusItem.bonusType) }}
                    onActionButtonPress={() => onBonusItemClaimPress(bonusItem)}
                    expiryText={translate('cashier.expiryMessage').replace('__DAYS__', bonusItem.expiryDays)}
                    note={translate('cashier.panVerificationRequired').replace('__DOC__', (bonusItem.releaseDocument || 'KYC').toUpperCase())}
                  />
                </CardView>
              )
            } else {
              return null
            }
          })
        }
      </>
    )
  }, [isDark, pendingBonuses])

  const OthersSection = useMemo(() => (
    <>
      <CashierSectionHeader title={translate('cashier.others')}/>
      {
        otherSectionItems
          .filter(item => {
            return (
              (item.navigateTo !== 'DrawerAccountSecurity' || passwordStatus) &&
              (item.navigateTo !== 'FTDBonusDetails' || showBonusEnquiry) &&
              (item.navigateTo !== 'PostSignupBonus' || (isBonusApplicable && timer > 0)) &&
              (item.navigateTo !== 'TaxLedgerReset' || (fyTdsSettlementSummary && !isDeducted && !amountToBeDeducted))
            )
          })
          .map((item, index) => (
            <CashierOtherItem
              testID={item.title}
              key={`${item.title}-${index}`}
              title={item.title}
              description={item.description}
              icon={item.icon}
              navigateTo={item.navigateTo}
              timer={ item.navigateTo === 'PostSignupBonus' ? timer : 0}
              options={item.options}
              Icon1={item?.Icon1}
            />
          ))
      }
    </>
  ), [isDark, otherSectionItems, passwordStatus, showBonusEnquiry, isBonusApplicable, timer])

  const CashierHeader = useMemo(() => (
    <View style={styles.Header}>
      <Animated.View style={[styles.Flex, titleStyle]}>
        <CustomImage style={styles.HeaderIcon} source={images.image_cashier_wallet} height={35} width={35} />
        <CustomFastText style={styles.HeaderTitle}>{translate('cashier.title')}</CustomFastText>
      </Animated.View>
      <Animated.Text style={[styles.TotalBalance, totalBalanceStyle]}>{`${translate('common.rupee')} ${convertNumberToCommasKLC(total, false, true)}`}</Animated.Text>
    </View>
  ), [isDark, total])

  const tdsApplicableComponent = useMemo(() => {
    if (!(!isDeducted && amountToBeDeducted)) return null
    return (
      <CustomShadowedView>
        <CustomTouchableOpacity onPress={() => navigation.navigate('TaxLedgerReset')} style={styles.TDSAlertRow}>
          <CustomImage source={images['image_tds_applicable']} style={styles.CardIconOffset} />
          <View style={styles.ButtonTextContainer}>
            <CustomText style={styles.OtherGreyStaticText}>{translate('cashier.cashierTdsApplicableTitle')}</CustomText>
            <CustomText style={styles.OtherGreySubText}>{'As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2024.'}</CustomText>
          </View>

          <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
        </CustomTouchableOpacity>
      </CustomShadowedView>
    )
  }, [isDeducted, amountToBeDeducted])

  const snapPoints = useMemo(() => {
    const height = commission >= 1 ? 380 : 240
    return [
      Device.screenHeight - (height + HEADER_HEIGHT),
      Device.screenHeight - HEADER_HEIGHT,
    ]
  }, [commission])

  const renderItem = useCallback(({ item }) => {
    switch (item) {
      case 'BANNERS':
        return cashierBanners?.length ? (
          <TinyCarouselReanimated
            items={cashierBanners}
            from={'CashierMain'}
            showHowToPlay={false}
            showLb={false}
            paginationStyle={styles.PaginationStyle}
          />
        ) : null
      case 'FTD':
        return (
          <Animated.View style={ftdAnimatedStyle}>
            <FTDBonusTileView />
          </Animated.View>
        )
      case 'PENDING_BONUS':
        return PendingBonusSection
      case 'OTHER_BALANCE':
        return OtherBalanceSection
      case 'OTHER_SECTION':
        return OthersSection
      case 'FOOTER_IMAGE':
        return <CustomImage source={images.image_cashier_footer} style={styles.FooterImage} />
      case 'TDS_APPLICABLE':
        return tdsApplicableComponent
      case 'LOADING':
        return <LoaderOthers />
      default:
        return null
    }
  }, [cashierBanners, PendingBonusSection, OtherBalanceSection, OthersSection])

  const onAnimate = useRef((_: number, toIndex: number) => {
    if (toIndex === 0) {
      bottomSheetFlatListRef.current?.scrollToOffset({ offset: 0, animated: true })
    }
  }).current

  return (
    <View style={styles.Container}>
      {CashierHeader}
      <View style={styles.ContentContainer}>
        {(isLoading && !isRefreshing) ? <Loader /> : CashBalanceSection}
        <BottomSheet
          snapPoints={snapPoints}
          animatedIndex={scrollY}
          handleIndicatorStyle={styles.HandleIndicatorStyle}
          ref={bottomSheetRef}
          onAnimate={onAnimate}
        >
          <BottomSheetFlatList
            ref={bottomSheetFlatListRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.BottomSheetListContentContainerStyle}
            renderItem={renderItem}
            data={(isLoading && !isRefreshing) ? CASHIER_LOADING_SECTIONS : CASHIER_SECTIONS}
          />
        </BottomSheet>
      </View>
    </View>
  )
})
