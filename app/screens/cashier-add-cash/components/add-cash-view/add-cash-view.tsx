import React, { useCallback, useEffect, useRef, useState } from 'react'

import { useTheme } from '@theme'

import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CircularProgress, CustomHorizontalList, CustomImage, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon, TinyCarouselReanimated } from '@components'
import { config } from '@config'
import {
  PaymentMethodModes,
  PaymentMethodSections,
  PaymentMethods,
  PaymentModes,
  SNACKBAR_STATUS,
  SelectionPaymentType,
  TransactionSuccessRate
} from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Device, TRACK_EVENTS, debounce, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import { Keyboard } from 'react-native'
import { makeStyles } from './add-cash-view.styles'
import { PaymentService } from '@services'
import { OfferListItemNew } from '../../../cashier-offers/components/offer-list-item-new'
import { SVGS, getImage } from '@assets'
import { AddCashCardView } from '../add-cash-card-view'
import { OffersAndPromotionsCard } from '../offers-and-promotions-card'
import { DepositBottomSheet } from '../deposit-bottom-sheet'
import { BreakupInfoModal } from '../../../cashier-add-cash-method/components'
import { translate } from '@translate'
import { ReKycStrip } from '../re-kyc-strip/re-kyc-strip'
import { round } from 'lodash'

export const AddCashView = observer(({ amount, goBackRoute, goBackRouteParams, isDepositLoading, setIsDepositLoading, onDeposit, transactionPaymentModeDetails, isPokerBreakActive, pokerBreakEndTime, setRgStatus, isAccountBlocked }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [value, onChangeText] = useState<number|string>(amount + '')
  const [isLimitExceeded, setIsLimitExceeded] = useState(false)
  const [isLimitExceededInitiallly, setIsLimitExceededInitiallly] = useState(false)
  const [isValidDepositAmount, setIsValidDepositAmount] = useState(false)
  const [appliedCodeError, setAppliedCodeError] = useState(false)
  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)

  const horizontalListRef = useRef(null)

  const { fyTdsSettlementSummary } = store.CashierStore
  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  const { allPromoCards } = store.PromoCardStore
  const { totalBalance, minimumDeposit } = store.CashierStore
  const { isKycDone, reKycStatus } = store.UserStore
  const { reKycDate } = store.AppStateStore

  const { appliedDepositCode, minDepositForAppliedCode, depositLimits, gstRate, gatewayFee, kycStatus, upiList, bankList, walletsList, savedCardsList, selectedPaymentMode, gatewayFees, deductGstInTwoParts, userGstCollectionRate, selectedAicPackage, aicMembershipDepositAmount, isAicMembershipAdded } = store.PaymentStore
  const { lastPaymentMode, lastPaymentModeDetails } = gatewayFee

  const { available, consumed, availableCount, consumedCount, typeCount, typeAmount, perTxnLimit } = depositLimits

  const featuredPromoCards = allPromoCards.filter(item => item.code && (['MY OFFER', 'FEATURED'].includes(item.couponTag)))

  const [promoCards, setPromoCards] = useState(featuredPromoCards)
  const [paymentMode, setPaymentMode] = useState(null)
  const [paymentModeKey, setPaymentModeKey] = useState(null)
  const [gatewayFeeComponent, setGatewayFeeComponent] = useState({})

  const { showSnackbar } = store.ToasterStore

  const [cvv, setCvv] = useState('')
  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  const showTxnPaymentModeUnaviableSnackbar = (): void => {
    store.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.ERROR,
      error: 'accountApi.transactionPaymentModeUnavailable'
    })
  }

  const getPaymentModeKey = (paymentMethod): string => {
    const payMode = paymentMethod?.toUpperCase()
    return payMode === 'DEBIT CARD' || payMode === 'CREDIT CARD' ? 'CARD' : payMode
  }

  const validateCards = (card1, card2): boolean => {
    const lastFourCard1 = card1?.cardNo?.slice(card1?.cardNo?.length - 4, card1?.cardNo?.length)
    const lastFourCard2 = card2?.last_four_digit
    const card2Expiry = card2?.expiry_month + '/' + card2?.expiry_year?.slice(2, 4)

    if (lastFourCard1 === lastFourCard2 && card1?.expiry === card2Expiry) {
      return true // Cards have the same last 4 digits, expiry date, and name on card
    }

    return false
  }

  const getPaymentMode = (mode, modeDetails, upis, banks, wallets, savedCards): null|string => {
    switch (getPaymentModeKey(mode)) {
      case PaymentMethodSections.UPI:
        return upis.find((element) => element.packageName === modeDetails?.payer_app_name)
      case PaymentMethodSections.NETBANKING:
        return banks.find((element) => element.code === modeDetails?.pay_code)
      case PaymentMethodSections.WALLET:
        return wallets.find((element) => element.code === modeDetails?.pay_code)
      case PaymentMethodSections.CARD:
        return savedCards.find((element) => validateCards(element, modeDetails))
      default:
        return null
    }
  }

  const getPaymentModeDetails = (): ObjectType => {
    if (transactionPaymentModeDetails) {
      const mode = getPaymentMode(transactionPaymentModeDetails.paymentMethod, transactionPaymentModeDetails.details, upiList, bankList, walletsList, savedCardsList)
      if (mode) {
        return { paymentMode: mode, paymentModeDeatils: transactionPaymentModeDetails.details, paymentModeKey: getPaymentModeKey(transactionPaymentModeDetails.paymentMethod) }
      }
    }

    const mode = getPaymentMode(lastPaymentMode, lastPaymentModeDetails, upiList, bankList, walletsList, savedCardsList)
    if (transactionPaymentModeDetails && !!mode) {
      showTxnPaymentModeUnaviableSnackbar()
    }
    return { paymentMode: mode, paymentModeDeatils: lastPaymentModeDetails, paymentModeKey: lastPaymentMode }
  }

  const getGatewayFeeComponent = useCallback((paymentMethodKey, mode) => {
    if (!mode || !paymentMethodKey) return null
    switch (paymentMethodKey) {
      case PaymentMethodSections.UPI:
        return gatewayFees?.upi
      case PaymentMethodSections.WALLET:
        return gatewayFees?.wallet
      case PaymentMethodSections.NETBANKING:
      case 'NB':
        return gatewayFees?.nb
      case 'DC':
      case 'DEBIT CARD':
        return gatewayFees?.dc
      case 'CC':
      case 'CREDIT CARD':
        return gatewayFees?.cc
      case PaymentMethodSections.CARD:
        return mode.cardType === SelectionPaymentType.CREDIT ? gatewayFees?.cc : gatewayFees?.dc
      default:
        return null
    }
  }, [gatewayFees])

  useEffect(() => {
    const appliedIndex = promoCards.findIndex(item => item.code === appliedDepositCode)
    if (appliedDepositCode && appliedIndex === -1) {
      let appliedPromoCardWithFeaturedCards = allPromoCards.filter(item => item.code && (item.code === appliedDepositCode))
      appliedPromoCardWithFeaturedCards = appliedPromoCardWithFeaturedCards.concat(featuredPromoCards)
      setPromoCards(appliedPromoCardWithFeaturedCards)
      horizontalListRef?.current?.scrollToOffset(0)
    } else if (appliedDepositCode) {
      setTimeout(() => {
        horizontalListRef?.current?.scrollToOffset(appliedIndex * (Device.screenWidth - 20))
      }, 0)
    }
  }, [appliedDepositCode])

  useEffect(() => {
    const { paymentMode: toUpdatePaymentMode, paymentModeKey: toUpdatePaymentModeKey } = getPaymentModeDetails()
    const toUpdateGatewayFee = getGatewayFeeComponent(toUpdatePaymentModeKey, toUpdatePaymentMode)
    const { paymentModesLowSuccessRate, disableDownMethods } = store.AppStaticConfigStore.cashierConfig
    const isDown =
      toUpdatePaymentMode?.transactionSuccessRate === TransactionSuccessRate.DOWN ||
      paymentModesLowSuccessRate.includes(toUpdatePaymentMode?.code)
    if (disableDownMethods && isDown) return

    if (!!toUpdatePaymentMode && !toUpdateGatewayFee) return
    setPaymentMode(toUpdatePaymentMode)
    setPaymentModeKey(toUpdatePaymentModeKey)
    setGatewayFeeComponent(toUpdateGatewayFee || {})
  }, [bankList.length, upiList.length, walletsList.length, savedCardsList.length, lastPaymentMode, transactionPaymentModeDetails])

  useEffect(() => {
    const valueInNum = parseInt(value) || 0
    if (appliedDepositCode) {
      if (value) {
        if (minDepositForAppliedCode > valueInNum) {
          setAppliedCodeError(true)
        } else {
          setAppliedCodeError(false)
        }
      } else {
        if (minDepositForAppliedCode) {
          setAppliedCodeError(true)
        }
      }
    } else {
      setAppliedCodeError(false)
    }
  }, [value, appliedDepositCode])

  useEffect(() => {
    if (Math.min(available - consumed, perTxnLimit) < minimumDeposit || availableCount - consumedCount < 1) {
      setIsLimitExceededInitiallly(true)
    } else {
      setIsLimitExceededInitiallly(false)
    }
  }, [available, consumed, availableCount, consumedCount, perTxnLimit])

  const validateDepositAmount = useCallback(debounce((val) => {
    const addedAmount = parseInt(String(val)) || 0
    const valueInNum = addedAmount
    if (valueInNum + consumed > available || valueInNum > perTxnLimit) {
      setIsLimitExceeded(true)
    } else {
      setIsLimitExceeded(false)
    }
    if (availableCount - consumedCount > 0 && valueInNum + consumed <= available && (addedAmount >= minimumDeposit || (addedAmount === 0 && isAicMembershipAdded)) && valueInNum <= perTxnLimit) {
      setIsValidDepositAmount(true)
    } else {
      setIsValidDepositAmount(false)
    }
  }, 300), [available, consumed, availableCount, consumedCount, perTxnLimit, isAicMembershipAdded])

  useEffect(() => {
    validateDepositAmount(value)
  }, [value, available, consumed, availableCount, consumedCount, perTxnLimit, isAicMembershipAdded])

  const onClickGstDeposit = (): void => {
    trackEventCleverTap(TRACK_EVENTS.GST_ON_DEPOSIT_CLICKED, store.AuthStore, { source: store.NavigationState.currentRouteName || '' })
    navigation.navigate('BrowserView', {
      uri: config.FAQ_GST,
      title: 'GST on Deposits',
      showCross: true
    })
  }

  const handleDeposit = async (): Promise<void | null>  => {
    switch (paymentModeKey) {
      case PaymentMethodSections.UPI:
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.UPI,
          selected_amount: amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
          payment_method: PaymentMethods.UPI,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.UPI, (clientAuthToken, orderId) => PaymentService.payWithUpiIntent(orderId, clientAuthToken, paymentMode))
        break
      case PaymentMethodSections.NETBANKING:
        if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(paymentMode)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.NETBANKING,
          selected_amount: amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
          payment_method: PaymentMethods.NETBANKING,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.NETBANKING, async (clientAuthToken, orderId) => await PaymentService.payWithNetBanking(orderId, clientAuthToken, paymentMode?.code))
        break
      case PaymentMethodSections.WALLET:
        if (isPayU) store.PaymentStore.updateSelectedWallet(paymentMode)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.WALLET,
          selected_amount: amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
          payment_method: PaymentMethods.WALLET,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => await PaymentService.payWithWallet(orderId, clientAuthToken, paymentMode?.code))
        break
      case PaymentMethodSections.CARD:
        if (/^[0-9]{3,4}$/.test(cvv) || paymentMode?.cvvLessSupport) {
          store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
          trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
            clicked_item_text: paymentMode?.name || PaymentMethods.CARD,
            selected_amount: amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
            payment_method: PaymentMethods.CARD,
            deposit_code: appliedDepositCode || ''
          })
          await onDeposit(
            paymentMode?.cardType === SelectionPaymentType.CREDIT ? PaymentMethodModes.CC : PaymentMethodModes.DC,
            async (clientAuthToken, orderId) => await PaymentService.payWithCard(orderId, clientAuthToken, { ...paymentMode, cvv })
          )
        } else {
          showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
        }
        break
      default:
        return null
    }
  }

  const onAddCash = async (changeMethod): Promise<void> => {
    Keyboard.dismiss()
    if (!changeMethod) {
      setIsDepositLoading(true)
    }
    store.PaymentStore.updateDepositAmount(parseInt(value || 0))

    trackEventCleverTap(
      TRACK_EVENTS.DEPOSIT_ATTEMPT,
      store.AuthStore,
      {
        amount: store.PaymentStore.amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
        deposit_aic_membership_checked: isAicMembershipAdded,
        aic_plan_type: isAicMembershipAdded ? selectedAicPackage?.packageName : '',
        plan_value: isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0
      },
      true
    )
    if (changeMethod) {
      navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      return
    }
    await handleDeposit()
    setIsDepositLoading(false)
  }

  const renderWelcomeCarousel = useCallback(({ item }) => (
    <OfferListItemNew
      code={item.code}
      minDeposit={item.minDeposit}
      description={item.description}
      coinCriteria={item.coinCriteria}
      tournamentName={item.tournamentName}
      couponTag={item.couponTag}
      containerStyle={promoCards?.length > 1 ? styles.NonFullWidthOffer : styles.FullWidthOffer}
      shouldNavigateToAddCash={false}
      maxBonus={item.maxBonus}
      tournamentStartDate={item.tournamentStartDate}
      showLottie={true}
      appliedDepositCode={appliedDepositCode}
    />
  ), [appliedDepositCode])

  const tdsApplicableComponent: React.FC = () => {
    if (!amountToBeDeducted || isDeducted) return null
    return (
      <CustomTouchableOpacity onPress={() => navigation.navigate('TaxLedgerReset')} style={styles.TDSAlertRow}>
        <CustomImage source={getImage('image_tds_applicable')} style={styles.TdsCardIconOffset} />
        <CustomView style={styles.TdsButtonTextContainer}>
          <CustomText style={styles.TdsOtherGreyStaticText}>{translate('cashier.cashierTdsApplicableTitle')}</CustomText>
          <CustomText style={styles.TdsOtherGreySubText}>{'As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2025.'}</CustomText>
        </CustomView>

        <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
      </CustomTouchableOpacity>
    )
  }

  const onBreakupModalHide = (): void => {
    setShowDepositBreakupModal(false)
  }

  const navigateToResponsibleGaming = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_SECTION_CLICKED, store.AuthStore, { source: 'add-cash' })
    navigation.navigate('ResponsibleGaming')
  }

  const banners = store?.AppConfigStore?.cashierAddCashBanners
  const { count = 3, limitPercentage = 75 } = store.AppStaticConfigStore.cashierConfig?.depositLimitNudge || {}

  const valueInNum = (parseInt(value) || 0) + aicMembershipDepositAmount

  let gstToBePaid = +((valueInNum * gstRate) / (100 + gstRate))
  if (deductGstInTwoParts) {
    gstToBePaid = round(round(gstToBePaid / 2, 2) * 2, 2)
  } else {
    gstToBePaid = round(gstToBePaid, 2)
  }
  const gstBorneByUser = userGstCollectionRate ? round(+((valueInNum * userGstCollectionRate) / (100 + gstRate)), 2) : 0
  const gstRefundedByUs = userGstCollectionRate ? round(+(gstToBePaid - gstBorneByUser), 2) : gstToBePaid

  const { maxCap = 0 } = gatewayFeeComponent || {}
  const processingFeeActuallyPaid = +((valueInNum * gatewayFeeComponent?.discFeeRate) / 100).toFixed(2)
  const processingFeeWithMaxCapCheck = processingFeeActuallyPaid > maxCap ? maxCap : processingFeeActuallyPaid
  const netPayAmount = +(valueInNum + processingFeeWithMaxCapCheck).toFixed()

  const isCountLimitAboutToReach = availableCount - consumedCount < count && availableCount > consumedCount
  const isAmountLimitAboutToReach = available && available > consumed && (consumed / available) * 100 > limitPercentage
  const isDepositLimitAboutToReach = isAmountLimitAboutToReach || isCountLimitAboutToReach

  const placeHolderText = `${available - consumed > minimumDeposit ? `Amount (${'\u20B9'}${minimumDeposit} - ${'\u20B9'}${convertNumberToCommasKLC(Math.min(perTxnLimit, available - consumed), false, true)})` : 'Enter Amount'}`

  return (
    <>
      <CustomScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled'>
        {((!kycStatus || !isKycDone) && isDepositLimitAboutToReach)
          ? <CustomTouchableOpacity style={styles.CompleteKycContainer} onPress={() => navigation.navigate('DrawerKycWrapper')}>
            <SVGS.KycShieldIcon />
            <CustomView style={styles.CompleteKycInfo}>
              <CustomText style={styles.NudgeHeading}>{'Complete one-time KYC'}</CustomText>
              <CustomText style={styles.NudgeSubHeading}>{'KYC helps you enjoy hassle-free transactions'}</CustomText>
            </CustomView>
            <Icon name={'table-arrow-up'} size={16} color={colors.palette.greyA6A} style={styles.RightIcon} />
          </CustomTouchableOpacity>
          : isDepositLimitAboutToReach
            ? <CustomTouchableOpacity disabled={isCountLimitAboutToReach} onPress={navigateToResponsibleGaming} style={styles.DepositLimitContainer}>
              {(!!availableCount || !!available) && <CircularProgress
                size={18}
                width={2}
                fill={isCountLimitAboutToReach ? (consumedCount / availableCount) * 100 : (consumed / available) * 100}
                tintColor={colors.palette.redF27}
                backgroundColor={colors.palette.greyD3D}
              />}
              <SVGS.RupeeEllipse style={styles.RupeeEllipseIcon}/>
              <CustomView style={styles.CompleteKycInfo}>
                <CustomText style={styles.NudgeHeading}>{`You are about to reach your ${isCountLimitAboutToReach ? typeCount : typeAmount} deposit ${isCountLimitAboutToReach ? 'count' : 'limit'}`}</CustomText>
                <CustomText style={styles.NudgeSubHeading}>{isCountLimitAboutToReach ? `${availableCount - consumedCount}/${availableCount} remaining` : `₹${consumed} out of ₹${available} deposited already`}</CustomText>
              </CustomView>
              {!isCountLimitAboutToReach && <Icon name={'table-arrow-up'} size={16} color={colors.palette.greyA6A} style={styles.RightIcon} />}
            </CustomTouchableOpacity>
            : reKycStatus
              ? (
                <ReKycStrip reKycStatus={reKycStatus} reKycDate={reKycDate} store={store}/>
              )
              : null}
        {tdsApplicableComponent()}
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.CashBalanceHeader}>
            <CustomView style={styles.CashBalanceTitle}>
              <CustomText style={styles.StaticText}>Total Balance</CustomText>
            </CustomView>
            <CustomView style={styles.CashBalanceValue}>
              <CustomText style={styles.BalanceText}>
                <CustomText style={styles.RupeeText}>{'\u20B9'}</CustomText>
                {convertNumberToCommasKLC(totalBalance, false, true)}
              </CustomText>
            </CustomView>
          </CustomView>
          <AddCashCardView gatewayFeeComponent={gatewayFeeComponent} setShowDepositBreakupModal={setShowDepositBreakupModal} isDepositLoading={isDepositLoading} setIsDepositLoading={setIsDepositLoading} paymentMode={paymentMode} appliedCodeError={appliedCodeError} isKycVerified={!(!kycStatus || !isKycDone)} isValidDepositAmount={isValidDepositAmount} isLimitExceeded={isLimitExceeded} isLimitExceededInitiallly={isLimitExceededInitiallly} value={value} onChangeText={onChangeText} amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} amountPlaceholder={placeHolderText} isPokerBreakActive={isPokerBreakActive} pokerBreakEndTime={pokerBreakEndTime} setRgStatus={setRgStatus} isAccountBlocked={isAccountBlocked}/>
          {banners ? <TinyCarouselReanimated items={banners} from={'CashierAddCash'} showHowToPlay={false} showLb={false} paginationStyle={styles.PaginationStyle} /> : null}
          {
            promoCards?.length
              ? (
                <>
                  <CustomView style={styles.SectionHeader}>
                    <CustomView style={styles.SectionHeaderTextContainer}>
                      <CustomText testID='cashier-add-cash-featured-offers-text' style={styles.SectionMainTitle}>{'Coupons & Offers'}</CustomText>
                    </CustomView>
                    <CustomTouchableOpacity testID='cashier-add-cash-featured-offers-view-all' onPress={() => navigation.navigate('CashierOffers')}>
                      <CustomView style={styles.SectionHeaderRedirectionContainer}>
                        <CustomText style={styles.SectionRedirectionText}>See All</CustomText>
                        <SVGS.ArrowLongRight fill={isDark ? '#FFF' : '#000'} width={20} />
                      </CustomView>
                    </CustomTouchableOpacity>
                  </CustomView>
                  <CustomHorizontalList
                    testID='cashier-add-cash-featured-offers-list'
                    data={promoCards}
                    renderItem={renderWelcomeCarousel}
                    containerStyle={styles.FeaturedCarouselContainer}
                    contentContainerStyle={styles.FeaturedOffersContainer}
                    showIndicator={promoCards?.length > 1}
                    keyExtractor={(item, index) => (item?.code || index)}
                    ref={horizontalListRef}
                    style={Device.isIOS && styles.OverflowVisible}
                  />
                </>
              )
              : (
                <OffersAndPromotionsCard />
              )}
          <CustomTouchableOpacity testID='learn-more-gst-button' onPress={onClickGstDeposit} style={styles.GstVideoContainer}>
            {isDark ? <SVGS.GstIconDark /> : <SVGS.GstIcon />}
            <CustomView style={styles.GstInfoHeadingContainer}>
              <CustomText style={styles.GstInfoHeading}>{'GST on Deposits'}</CustomText>
              <CustomText style={styles.GstInfoSubHeading}>{'Know more about GST with a video & FAQs'}</CustomText>
            </CustomView>
            <CustomView style={styles.ArrowContainer}>
              <CustomView style={styles.Arrow} />
            </CustomView>
          </CustomTouchableOpacity>
          <CustomView style={styles.PaymentMethodsContainer}>
            <CustomText style={styles.PaySecurelyText}>{'PAY SECURELY USING'}</CustomText>
            {isDark ? <SVGS.PaymentMethodsDark /> : <SVGS.PaymentMethods />}
          </CustomView>
          <CustomImage source={getImage('image_cashier_footer')} style={styles.FooterImage}/>
        </CustomView>
      </CustomScrollView>

      {

        <DepositBottomSheet
          paymentMode={paymentMode}
          onDepositPress={() => onAddCash(false)}
          cvvLessSupport={paymentMode?.cvvLessSupport}
          showCvv={paymentModeKey === PaymentMethodSections.CARD && !paymentMode?.cvvLessSupport} setCvv={setCvv}
          onPayUsingPress={() => onAddCash(true)}
          netPayAmount={netPayAmount}
          gstBonus={gstRefundedByUs}
          show={(isValidDepositAmount) && paymentMode && !appliedCodeError}
          isPaymentEnabled = {!(paymentModeKey === PaymentMethodSections.CARD && (paymentMode?.cvvLessSupport ? false : !cvv))}
          isValidDepositAmount = {isValidDepositAmount}
          isDepositLoading={isDepositLoading}
          selectedAicPackage={isAicMembershipAdded ? selectedAicPackage : null}
          addToWalletAmount={parseInt(value) || 0}
        />
      }
      {gatewayFees?.feeGstRate && <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />}
    </>
  )
})
