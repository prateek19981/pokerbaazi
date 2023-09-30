import React, { useCallback, useEffect, useRef, useState } from 'react'
import { RefreshControl, ScrollView, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import {
  CardView,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  FTDBonusTileView,
  Icon,
  ScreenHeader,
  TinyCarouselReanimated,
} from '@components'
import { Device, convertNumberToCommasKLC, DATE_FORMAT, getDateDifferenceWithInputFormat, images, TIME_HANDS, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, animateTiming } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { DIALOG_STATE, SnackbarStatus } from '@constants'
import { useTheme } from '@theme'
import { config } from '@config'

import { CashierBalanceItem, CashierOtherItem, CashierSectionHeader, Loader } from '../components'

import { makeStyles } from './cashier-main.styles'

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

export interface CashierMainFullProps {}

const otherSectionItems = [
  {
    title: translate('accountApi.cashierFAQ'),
    description: translate('accountApi.cashierFaqDescription'),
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
    title: translate('accountApi.cashierMyTransactionsTitle'),
    description: translate('accountApi.cashierMyTransactionsSubText'),
    icon: 'image_transactions',
    Icon1: MyTransactionIcon,
    navigateTo: 'CashierTransactions'
  },
  {
    title: translate('accountApi.ftdBonusTitle'),
    description: translate('accountApi.ftdBonusSubText'),
    icon: 'image_bonus',
    Icon1: BonusEnquiry,
    navigateTo: 'FTDBonusDetails'
  },
  {
    title: translate('accountApi.cashierOffersTitle'),
    description: translate('accountApi.cashierOffersSubText'),
    icon: 'image_offers',
    Icon1: OffersIcon,
    navigateTo: 'CashierOffers'
  },
  {
    title: translate('accountApi.cashierCoinsEnquiryTitle'),
    description: translate('accountApi.cashierCoinsEnquirySubText'),
    icon: 'image_coins_summary',
    Icon1: CoinEnquiry,
    navigateTo: 'CashierCoinsEnquiry'
  },
  {
    title: translate('accountApi.cashierAccountSecurity'),
    description: translate('accountApi.cashierAccountSecuritySubText'),
    icon: 'image_account_security',
    Icon1: AccountSecurity,
    navigateTo: 'DrawerAccountSecurity'
  },
  {
    title: translate('accountApi.cashierResponsibleGamingTitle'),
    description: translate('accountApi.cashierResponsibleGamingSubText'),
    icon: 'image_lock',
    Icon1: ResponsibleGamingIcon,
    navigateTo: 'ResponsibleGaming'
  },
  {
    title: translate('accountApi.cashierTdsCertificateDownload'),
    description: translate('accountApi.cashierTdsCertificateDownloadSubtext'),
    icon: 'image_tds_certificate',
    Icon1: TdsIcon,
    navigateTo: 'CashierTdsCertificate'
  },
  {
    title: translate('accountApi.postSignupBonusCodeHeader'),
    description: translate('accountApi.postSignupBonusCodeMsg'),
    icon: 'post_signup_bonus_icon',
    Icon1: ReferralIcon,
    navigateTo: 'PostSignupBonus'
  },
  {
    title: translate('accountApi.cashierGiftCardTitle'),
    description: translate('accountApi.cashierGiftCardSubText'),
    icon: 'image_redeem_gift_card',
    Icon1: RedeemIcon,
    navigateTo: 'CashierGiftCard'
  },
]

const getTitle = (bonusType) => {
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

const getBonusText = (bonusType) => {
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

const RightContainer = ({ amount, description, onPress, testID }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomPressable testID={testID} useRn={false} style={styles.BlueBox} onPress={onPress}>
      <CustomText style={styles.Amount}>{`${translate('common.rupee')} ${convertNumberToCommasKLC(amount, false, true)}`}</CustomText>
      <View style={styles.DescriptionContainer}>
        <CustomText style={styles.Description}>{description}</CustomText>
        <Icon name={'info-icon-cashier'} size={11} style={styles.InfoIcon} color={isDark ? colors.palette.greyA6A : colors.palette.black80}/>
      </View>
    </CustomPressable>
  )
}

export const CashierMain: React.FunctionComponent<CashierMainFullProps> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const isInitialDataFetched = useRef(false)

  const { avatarImage } = store.AuthStore
  const { kycRemainingSteps: kyc, postSignupBonusCode } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { bonusExpiry = '', isBonusApplicable = false } = postSignupBonusCode
  const { isCommissionWithdrawEnabled, messages } = store.AppStaticConfigStore.cashierConfig || {}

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

  const { kycRemainingStep = 4 } = kyc

  const { ftdBonus } = store.UserStore
  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode && store.AppStaticConfigStore.ftdHomeTileConfig.showBannerOnCashier

  const timer = bonusExpiry && isBonusApplicable ? getDateDifferenceWithInputFormat(bonusExpiry, null, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : 0

  const animatedValue = useSharedValue(0)

  const initCashierInfo = useRef(async () => {
    await store.UserStore.getCashierRelatedData()
    await store.CashierStore.getCashierData(false)
    if (store.AppStaticConfigStore.ftdHomeTileConfig.showBannerOnCashier) {
      store.UserStore.getProfileDetails("Cashier", ['ftd_details'])
    }
    store.CashierStore.getPendingBonus(false)
  }).current

  const openDialog = useRef((header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    const dynamicValues = {
      header: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    store.ToasterStore.showDialog({ status, header, message, note, buttons, dynamicValues })
  }).current

  const openWithdrawableModal = useRef(() => {
    openDialog('cashier.winnings', 'accountApi.withdrawableBalanceInfoMessage',)
  }).current

  const openDepositModal = useRef(() => {
    openDialog('cashier.depositCash', 'accountApi.depositBalanceInfoMessage',)
  }).current

  const openRealCashBonusModal = useRef(() => {
    openDialog('cashier.promoBalance', 'accountApi.realCashInfoMessage',)
  }).current

  const openPracticeChipsModal = useRef(() => {
    openDialog('accountApi.practiceChipInfoHeader', 'accountApi.practiceChipInfoMessage')
  }).current

  const openLockedAmountModal = useRef(() => {
    openDialog('accountApi.lockedAmountInfoHeader', 'accountApi.lockedAmountInfoMessage')
  }).current

  const openLockedBonusModal = useRef(() => {
    openDialog('cashier.lockedFtdBonusInfoHeader', 'cashier.lockedFtdBonusInfoMessage')
  }).current

  const openCommissionAmountModal = useCallback(() => {
    store.ToasterStore.showDialog({ header: translate('accountApi.commissionInfoHeader'), message: messages?.commissionDescription }, { translate: false })
  }, [messages?.commissionDescription])

  const ftdAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: animatedValue.value * 104,
      marginBottom: animatedValue.value * 20,
      marginTop: animatedValue.value * 8,
      opacity: animatedValue.value,
    }
  })

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await initCashierInfo()
    setRefreshing(false)
  }).current

  const onNavigation = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'PROCEED' })
    navigation.navigate('DrawerKycWrapper')
  }).current

  const onWithdrawPress = (isCommission = false, text, section) => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAW_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )

    // openDialog(
    //   'accountApi.kycPendingHeader',
    //   'accountApi.kycPendingMessage',
    //   null,
    //   DIALOG_STATE.FAILURE,
    //   [
    //     {
    //       actionText: 'PROCEED',
    //       action: onNavigation,
    //     },
    //     {
    //       actionText: 'CANCEL',
    //       action: () => trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, { clicked_item_text: 'CANCEL' }),
    //       style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
    //     },
    //   ],
    // )
    // return
    if (isCommission) {
      navigation.navigate('CashierCommission', { fetchData: false })
    } else if (!kycRemainingStep) {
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

  const onAddCashPress = useRef((text, section) => {
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    navigation.navigate('CashierAddCash')
  }).current

  const onPendingBonusInfoIconPress = useRef((bonusType) => {
    const { header, message } = getBonusText(bonusType)
    if (header && message) openDialog(header, message)
  }).current

  const onBonusItemClaimPress = useRef((bonusItem) => {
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

  useFocusEffect(
    useRef(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        await initCashierInfo()
        setLoading(false)
        isInitialDataFetched.current = true
      })()

    }).current
  )

  useEffect(() => {
    animateTiming(animatedValue, showFtdTile ? 1 : 0, { delay: 1000, duration: 500 })
  }, [showFtdTile])

  const RightHeaderComponent = useRef(({ isLoading, isRefreshing }) => (
    <CustomTouchableOpacity disabled={isLoading || isRefreshing} onPress={() => onAddCashPress(translate('cashier.addCash'), "header")} style={styles.RightComponent}>
      <CustomText style={styles.RightComponentText}>{translate('cashier.addCash')}</CustomText>
    </CustomTouchableOpacity>
  )).current

  const onTransactionNavigation = useRef(() => {
    navigation.navigate('CashierTransactions')
  }).current

  const CashBalanceSection = () => {
    return (
      <CustomShadowedView>
        <CardView style={styles.CardView}>
          <CustomImageBackground
            source={images.image_blue_bg}
            imageStyle={styles.BgImage}
            style={styles.ImageContainer}
          >
            <View style={styles.BalanceContainer}>
              <CustomText style={styles.TotalBalance}>{`${translate('common.rupee')} ${convertNumberToCommasKLC(totalBalance, false, true)}`}</CustomText>
              <CustomText style={styles.TotalBalanceDesc}>{translate('cashier.totalBalance')}</CustomText>
            </View>

            <CustomTouchableOpacity hitSlop={{ top: 10, bottom: 20, left: 10, right: 10 }} onPress={onTransactionNavigation} style={styles.TransactionContainer}>
              <CustomText style={styles.Transactions}>{translate('cashier.allTransactions')}</CustomText>
              <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} />
            </CustomTouchableOpacity>

          </CustomImageBackground>

          <View style={styles.RightFlex}>
            <RightContainer testID='cashier-main-deposit-amount' amount={depositAmount} description={translate('cashier.depositCash')} onPress={openDepositModal} />
            <RightContainer testID='cashier-main-bonus-cash-amount' amount={bonus} description={translate('cashier.promoBalance')} onPress={openRealCashBonusModal} />
            <RightContainer testID='cashier-main-winnings-amount' amount={winAmount} description={translate('cashier.winnings')} onPress={openWithdrawableModal} />
          </View>

        </CardView>
        <View style={styles.TableTopButtons}>

          <CustomPressable testID='cashier-main-add-cash-button' animated={true} onPress={() => onAddCashPress(translate('cashier.addCash'), "Cash Balance Section")} style={[styles.Button, styles.LeftButton]}>
            <Icon name={'plus'} color={colors.palette.whiteFF} size={20} style={styles.Icon} />
            <CustomText style={styles.ButtonText}>{translate('cashier.addCash')}</CustomText>
          </CustomPressable>

          <CustomPressable testID='cashier-main-withdraw-button' animated={true} onPress={() => onWithdrawPress(false, translate('cashier.withdraw'), "Cash Balance Section")} style={[styles.Button, styles.RightButton]}>
              <Icon name={'minus'} color={colors.palette.whiteFF} size={20} style={styles.Icon} />
            <CustomText style={styles.ButtonText}>{translate('cashier.withdraw')}</CustomText>
          </CustomPressable>

        </View>
      </CustomShadowedView>
    )
  }

  const OtherBalanceSection = () => {
    return (
      <CustomShadowedView>
        <View style={styles.OtherBalanceCardView}>

        {
          commission
            ? (
              <CashierBalanceItem
                title={translate('cashier.commissionBalance')}
                actionButtonLabel={translate(isCommissionWithdrawEnabled ? 'cashier.withdraw' : 'cashier.transfer')}
                value={commission}
                isRealMoney={true}
                onInfoIconPress={openCommissionAmountModal}
                onActionButtonPress={() => onWithdrawPress(true, translate('cashier.withdraw'), "Commission Balance Section")}
                icon={'ic_commission-Balance'}
              />
              ) : null
          }
          <CashierBalanceItem
            title={translate('cashier.practiceChips')}
            actionButtonLabel={translate('cashier.claim')}
            value={practiceChips}
            isRealMoney={false}
            onInfoIconPress={openPracticeChipsModal}
            onActionButtonPress={store.CashierStore.claimPracticeChips}
            isActionButtonDisabled={isPracticeChipsClaimed}
            icon={'ic_practice-chips'}
            containerStyle={commission && commission > 0 && styles.BorderTop}
          />

          {/* <CashierBalanceItem */}
          {/*  title={ translate('cashier.rewardPoints')} */}
          {/*  actionButtonLabel={ translate('cashier.store')} */}
          {/*  value={ rewardPoints} */}
          {/*  isRealMoney={ false} */}
          {/*  onInfoIconPress={ openRewardPointsModal} */}
          {/*  onActionButtonPress={ () => {}} */}
          {/*  isActionButtonDisabled={ true} */}
          {/*  TitleSvg={StarIcon} */}
          {/* /> */}

          {
            !!lockedAmount &&
              <CashierBalanceItem
                title={translate('cashier.lockedAmount')}
                actionButtonLabel={translate('cashier.detail')}
                value={lockedAmount}
                isRealMoney={true}
                onInfoIconPress={openLockedAmountModal}
                onActionButtonPress={ () => navigation.navigate('LockedAmountDetail')}
                titlePng={'releasable_deposit'}
                icon={'ic_locked-amount'}
                containerStyle={styles.BorderTop}
              />
          }
          {
            (ftdBonusAmount > 0) &&
            <CashierBalanceItem
              title={translate('cashier.ftdBonusAmount')}
              actionButtonLabel={translate('cashier.detail')}
              value={ftdBonusAmount}
              isRealMoney={true}
              onInfoIconPress={openLockedBonusModal}
              onActionButtonPress={ () => navigation.navigate('FTDBonusDetails')}
              titlePng={'releasable_bonus'}
              icon={'ic_releasable-bonus'}
              containerStyle={styles.BorderTop}
              />
          }
        </View>
      </CustomShadowedView>
    )
  }

  const PendingBonusSection = () => {

    if (!pendingBonuses.length) return null

    return (
      <>
        {/* <CashierSectionHeader title={translate('cashier.claimYourBonus')}/> */}
        {
          pendingBonuses.map((bonusItem, index) => {
            if (bonusItem.amount > 0) {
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
  }

  const OthersSection = () => (
    <>
      <CashierSectionHeader title={translate('cashier.others')}/>
      {
        otherSectionItems
          .filter(item => {
            return (
              (item.navigateTo !== 'DrawerAccountSecurity' || passwordStatus) &&
              (item.navigateTo !== 'FTDBonusDetails' || showBonusEnquiry) &&
              (item.navigateTo !== 'PostSignupBonus' || (isBonusApplicable && timer > 0))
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
  )

  const banners = store?.AppConfigStore?.cashierBanners

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={avatarImage}
        rightComponent={<RightHeaderComponent isLoading={isLoading} isRefreshing={isRefreshing}/>}
        containerStyle={styles.HeaderContainer}
        title={translate('cashier.title')}
        titleColor={colors.headerTitleColor}
      />
       {isLoading && !isRefreshing
         ? <Loader />
         : (
           <ScrollView
             refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
             showsVerticalScrollIndicator={false}
           >
              <CashBalanceSection/>
              {banners ? <TinyCarouselReanimated items={banners} from={'CashierMain'} showHowToPlay={false} showLb={false} paginationStyle={styles.PaginationStyle} /> : null}
              <Animated.View style={ftdAnimatedStyle}><FTDBonusTileView /></Animated.View>
              <PendingBonusSection/>
              <OtherBalanceSection/>
              <OthersSection/>
              <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/>
              <View style={styles.PaddingBottom} />
           </ScrollView>
           )
       }
    </View>
  )
})
