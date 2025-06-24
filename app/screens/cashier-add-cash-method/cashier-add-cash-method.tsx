import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, LoadProgress, ScreenHeader, TotalAmountBottomSheetGst, ProcessingFeeStrip, TotalAmountBottomSheet, CustomView, CustomImage } from '@components'
import { addCommasToNumber, AppHaptics, convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {
  BottomSpace,
  DialogStatus,
  PaymentMethodModes,
  PaymentMethods,
  PaymentMethodSections,
  PaymentModes,
  SelectionPaymentType,
  SNACKBAR_STATUS,
  getBlockedOptions,
  getFluctuateOptions,
  TransactionSuccessRate
} from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { DATE_FORMAT, getFormattedDate, PaymentService } from '@services'
import { useTheme } from '@theme'

import { AddedCardList, AddNewButton, BreakupInfoModal, Loader, PayOption, GstFreePopup } from './components'

import { makeStyles } from './cashier-add-cash-method.styles'
import { useDeposit } from './deposit-hook'
import { getImage } from '@assets'

const ScreenId = 'Cashier.AddCashMethod'

const getBlockedOptionText = (newOption) => {
  const options = [...newOption]
  const length = options?.length || 0
  if (length > 1) {
    options[length - 2] = options[length - 2] + ' and ' + options[length - 1]
    options.pop()
  }
  return options?.join(', ') || ''
}

export interface CashierAddCashMethodProps {
  route: { params: ObjectType }
}

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(({ route }: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { showSnackbar } = store.ToasterStore
  const { goBackRoute, goBackRouteParams, goBackCallback } = route?.params || {}

  const { gstApplicableOnDeposit } = store.PaymentStore

  const [isLoading, setLoading] = useState(true)
  const [bottomSpace, setBottomSpace] = useState<BottomSpace>(BottomSpace.SheetClosed)
  const [isPaymentInitiateFailed, setPaymentInitiateFailedStatus] = useState(false)

  const [selectedCashMethod, setSelectedCashMethod] = useState(null)
  const [selectedPaymentType, setSelectedPaymentType] = useState<PaymentMethodSections|''>('')
  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)
  const [deletedCard, setDeletedCard] = useState('0')
  const showTotalPaybleAmount = !!selectedCashMethod && !showDepositBreakupModal
  const {
    amount: baseAmount,
    paymentUrl,
    pendingPaymentsData,
    selectedPaymentMode,
    customerId,
    upiList,
    appliedDepositCode,
    walletsList,
    savedCardsList,
    bankList,
    recommendedNetBankingList,
    recommendedWalletList,
    recommendedUpiList,
    recommendedPaymentMethodList,
    shouldShowGstFreePopup,
    gst,
    amountToBeCredited = 0,
    aicMembershipDepositAmount,
    selectedAicPackage,
    isAicMembershipAdded
  } = store.PaymentStore

  const { membershipExpiryDate } = store.AICStore

  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const fullName = firstName ? firstName + ' ' + lastName : userNickname

  const amount = baseAmount + aicMembershipDepositAmount

  const { rate = 0, refundRate = 0, amountToBeRefunded = 0 } = gst || {}

  const [showGstModal, shouldShowFreeGstModal] = useState(shouldShowGstFreePopup)

  const { depositInProcess, isDepositInitiated, onDeposit } = useDeposit()

  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  const initiatePaymentSDK = async (withLoader = false) => {
    if (withLoader) setLoading(true)
    const initiated = await PaymentService.initSDK(customerId)
    setPaymentInitiateFailedStatus(!initiated)
    if (withLoader) setLoading(false)
    return true
  }

  const onInfoIconPress = () => {
    Keyboard.dismiss()
    setShowDepositBreakupModal(true)
  }

  const onBackPress = (): void => {
    navigation.goBack()
  }

  const onHardwareBackPress = (): boolean => {
    goBackCallback?.()
    return true
  }

  const isRecommendedSelected = () => {
    if (recommendedPaymentMethodList?.length) {
      const isSelected = recommendedPaymentMethodList.some(item => item?.code === selectedCashMethod?.code)
      return isSelected
    }
    return false
  }

  const evaluateBottomSpace = useMemo(() => {
    switch (bottomSpace) {
      case BottomSpace.SheetClosed: return styles.BottomSpaceSheetClosed
      case BottomSpace.SheetOpenAllBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenAllBreakupClosedWithGst : styles.BottomSpaceSheetOpenAllBreakupClosed
      case BottomSpace.SheetOpenOnlyProcessingBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst : styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosed
      case BottomSpace.SheetAllOpen: return gstApplicableOnDeposit ? styles.BottomSpaceSheetAllOpenWithGst : styles.BottomSpaceSheetAllOpen
      default: return styles.BottomSpaceSheetAllOpen
    }
  }, [bottomSpace, gstApplicableOnDeposit])

  /**
   * selectedpayment == recommended ==> further check for payment method
   * selectedpaymeent == card ==> further check for cc or dc
   */
  const paymentMethodForBottomSheet: PaymentMethodModes =
    selectedPaymentType === PaymentMethodSections.RECOMMENDED
      ? selectedCashMethod?.type === SelectionPaymentType.WALLET
        ? PaymentMethodModes.WALLET
        : selectedCashMethod?.type === SelectionPaymentType.NETBANKING
          ? PaymentMethodModes.NETBANKING
          : PaymentMethodModes.UPI
      : selectedPaymentType === PaymentMethodSections.CARD
        ? selectedCashMethod?.cardType === SelectionPaymentType.CREDIT ? PaymentMethodModes.CC : PaymentMethodModes.DC
        : selectedPaymentType as PaymentMethodModes

  const processingPaymentMethodForRecommended: PaymentMethodModes | '' =
  selectedPaymentType === PaymentMethodSections.RECOMMENDED || isRecommendedSelected()
    ? selectedCashMethod?.type === SelectionPaymentType.WALLET
      ? PaymentMethodModes.WALLET
      : selectedCashMethod?.type === SelectionPaymentType.NETBANKING
        ? PaymentMethodModes.NETBANKING
        : PaymentMethodModes.UPI
    : ''

  const processingPaymentMethodForCards: PaymentMethodModes | '' = selectedPaymentType === PaymentMethodSections.CARD
    ? selectedCashMethod?.cardType === SelectionPaymentType.CREDIT ? PaymentMethodModes.CC : PaymentMethodModes.DC
    : ''

  const paymentMethodSections = useMemo(() => {
    const sections = []
    isAicMembershipAdded && sections.push({type: PaymentMethodSections.AIC})
    sections.push({ type: PaymentMethodSections.RECOMMENDED })
    savedCardsList?.length && sections.push({ type: PaymentMethodSections.CARD })
    sections.push({ type: PaymentMethodSections.UPI })
    !savedCardsList?.length && sections.push({ type: PaymentMethodSections.CARD })
    sections.push({ type: PaymentMethodSections.NETBANKING })
    sections.push({ type: PaymentMethodSections.WALLET })

    return sections
  }, [savedCardsList])

  const onDeleteCard = (card) => {
    const { paymentOptionId } = card

    store.ToasterStore.showDialog({
      id: ScreenId,
      status: DialogStatus.REQUESTED,
      header: 'accountApi.removeCardHeader',
      message: 'accountApi.removeCardMessage',
      note: null,
      buttons: [
        {
          actionText: 'NO',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText }
        },
        {
          actionText: 'YES',
          action: async () => {
            // reseting state on card deletion
            setSelectedCashMethod(null)
            setSelectedPaymentType('')
            try {
              setDeletedCard(paymentOptionId)
              const deleted = await store.PaymentStore.deleteCard(paymentOptionId)
              if (deleted) {
                await store.PaymentStore.getPaymentStoreData()
              }
              setDeletedCard('0')
            } catch {
              setDeletedCard('0')
            }
          }
        }
      ]
    })
  }

  const renderGstFreeDetails = () => {
    const isAllGstRefunded = refundRate === 100
    let refundAmount = amountToBeRefunded
    if (refundAmount % 1 !== 0) {
      refundAmount = addCommasToNumber(refundAmount?.toFixed(2))
    } else {
      refundAmount = addCommasToNumber(refundAmount)
    }
    const totalRequestedAmountInKLC = convertNumberToCommasKLC(amountToBeRefunded + amountToBeCredited, false, true)

    return (
      <GstFreePopup
        amount={convertNumberToCommasKLC((amountToBeRefunded + amountToBeCredited), false, true)}
        isAllGstRefunded={isAllGstRefunded}
        toBeRefundedAmountInKLC={refundAmount}
        totalRequestedAmountInKLC={totalRequestedAmountInKLC}
        rate={rate}
        refundRate={refundRate}
        visible={showGstModal && isAllGstRefunded}
        onClose={() => {
          shouldShowFreeGstModal(false)
        }}
      />
    )
  }

  const onPaytmAllInOne = async () => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: 'Pay',
      selected_amount: amount,
      payment_method: 'PayTM',
      deposit_code: appliedDepositCode || ''
    })
    await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => await PaymentService.payWithWallet(orderId, clientAuthToken, 'PAYTM'))
  }

  const getPaymentFormData = () => {
    const formBody = []
    const paymentParams = pendingPaymentsData?.[0]
    for (const key in paymentParams) {
      if (paymentParams[key]) {
        const encodedKey = encodeURIComponent(key)
        const encodedValue = encodeURIComponent(paymentParams[key])
        formBody.push(encodedKey + '=' + encodedValue)
      }
    }
    return formBody.join('&')
  }

  const onWebViewStateChange = async (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if (currentWebViewUrl.includes(config.PAYMENT_RETURN_URL)) {
      navigation.dispatch(StackActions.pop(1))
      store.PaymentStore.updateRedirectionParams({ goBackRoute, goBackRouteParams })
      await store.PaymentStore.getCurrentPaymentStatus()
      navigation.navigate('Home')
      store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      store.PaymentStore.updateAppliedDepositCode('')
    }
  }

  const onPayUWebBackPress = () => {
    store.PaymentStore.clearPaymentState()
    store.ToasterStore.showSnackbar({ id: ScreenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.youAbortedTransaction' })
    navigation.goBack()
  }

  const getPaymentMethodOptions = () => {
    const paymentMethodOptions = {}
    if (selectedPaymentMode === PaymentModes.PAYU) {
      const formData = getPaymentFormData()
      paymentMethodOptions.method = 'POST'
      paymentMethodOptions.headers = { 'Content-Type': 'application/x-www-form-urlencoded' }
      paymentMethodOptions.body = formData
      paymentMethodOptions.onBackButtonPress = onPayUWebBackPress
    }
    return paymentMethodOptions
  }

  const handleDeposit = async () => {
    switch (selectedPaymentType) {
      case PaymentMethodSections.RECOMMENDED:
        if (selectedCashMethod.type === SelectionPaymentType.WALLET) {
          if (selectedCashMethod.code.to === 'PAYTM') {
            onPaytmAllInOne()
            break
          } else {
            if (isPayU) store.PaymentStore.updateSelectedWallet(selectedCashMethod)
            store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
            trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
              clicked_item_text: selectedCashMethod?.name || PaymentMethods.WALLET,
              selected_amount: amount,
              payment_method: PaymentMethods.WALLET,
              deposit_code: appliedDepositCode || ''
            })
            await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => await PaymentService.payWithWallet(orderId, clientAuthToken, selectedCashMethod.code))
            break
          }
        } else if (selectedCashMethod.type === SelectionPaymentType.NETBANKING) {
          if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(selectedCashMethod)
          store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
          trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
            clicked_item_text: selectedCashMethod?.name || PaymentMethods.NETBANKING,
            selected_amount: amount,
            payment_method: PaymentMethods.NETBANKING,
            deposit_code: appliedDepositCode || ''
          })
          await onDeposit(PaymentMethodModes.NETBANKING, async (clientAuthToken, orderId) => await PaymentService.payWithNetBanking(orderId, clientAuthToken, selectedCashMethod.code))
          break
        } else if (selectedCashMethod.type === SelectionPaymentType.UPI) {
          store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
          trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
            clicked_item_text: selectedCashMethod?.name || PaymentMethods.UPI,
            selected_amount: amount,
            payment_method: PaymentMethods.UPI,
            deposit_code: appliedDepositCode || ''
          })
          await onDeposit(PaymentMethodModes.UPI, (clientAuthToken, orderId) => PaymentService.payWithUpiIntent(orderId, clientAuthToken, selectedCashMethod))
          break
        }
        break
      case PaymentMethodSections.UPI:
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: selectedCashMethod?.name || PaymentMethods.UPI,
          selected_amount: amount,
          payment_method: PaymentMethods.UPI,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.UPI, (clientAuthToken, orderId) => PaymentService.payWithUpiIntent(orderId, clientAuthToken, selectedCashMethod))
        break
      case PaymentMethodSections.NETBANKING:
        if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(selectedCashMethod)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: selectedCashMethod?.name || PaymentMethods.NETBANKING,
          selected_amount: amount,
          payment_method: PaymentMethods.NETBANKING,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.NETBANKING, async (clientAuthToken, orderId) => await PaymentService.payWithNetBanking(orderId, clientAuthToken, selectedCashMethod.code))
        break
      case PaymentMethodSections.WALLET:
        if (isPayU) store.PaymentStore.updateSelectedWallet(selectedCashMethod)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: selectedCashMethod?.name || PaymentMethods.WALLET,
          selected_amount: amount,
          payment_method: PaymentMethods.WALLET,
          deposit_code: appliedDepositCode || ''
        })
        await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => await PaymentService.payWithWallet(orderId, clientAuthToken, selectedCashMethod.code))
        break
      case PaymentMethodSections.CARD:
        if ((/^[0-9]{3,4}$/.test(selectedCashMethod?.cvv)) || selectedCashMethod?.cvvLessSupport) {
          store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
          trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
            clicked_item_text: selectedCashMethod?.name || PaymentMethods.CARD,
            selected_amount: amount,
            payment_method: PaymentMethods.CARD,
            deposit_code: appliedDepositCode || ''
          })
          await onDeposit(
            selectedCashMethod?.cardType === SelectionPaymentType.CREDIT ? PaymentMethodModes.CC : PaymentMethodModes.DC,
            async (clientAuthToken, orderId) => await PaymentService.payWithCard(orderId, clientAuthToken, selectedCashMethod)
          )
        } else {
          showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
        }
        break

      default:
        return null
    }
  }

  // recommended section
  const onRecommendedPress = (recommendedItem) => {
    if (selectedCashMethod && selectedCashMethod?.code === recommendedItem?.code) {
      setSelectedCashMethod(null)
      setSelectedPaymentType('')
    } else {
      setSelectedCashMethod(recommendedItem)
      setSelectedPaymentType(PaymentMethodSections.RECOMMENDED)
    }
  }

  // upi section
  const onAvailableAppUpiPress = (app) => {
    if (selectedCashMethod && selectedCashMethod?.code === app?.code) {
      setSelectedCashMethod(null)
      setSelectedPaymentType('')
    } else {
      setSelectedCashMethod(app)
      setSelectedPaymentType(PaymentMethodSections.UPI)
    }
  }

  // internet banking section
  const onNetBankingPress = (bank) => {
    if (selectedCashMethod && selectedCashMethod?.code === bank?.code) {
      setSelectedCashMethod(null)
      setSelectedPaymentType('')
    } else {
      setSelectedCashMethod(bank)
      setSelectedPaymentType(PaymentMethodSections.NETBANKING)
    }
  }

  // wallet section
  const onWalletPress = (wallet) => {
    if (selectedCashMethod && selectedCashMethod?.code === wallet?.code) {
      setSelectedCashMethod(null)
      setSelectedPaymentType('')
    } else {
      setSelectedCashMethod(wallet)
      setSelectedPaymentType(PaymentMethodSections.WALLET)
    }
  }

  // card section
  const onSavedCardPress = (card) => {
    if (!(selectedCashMethod && selectedCashMethod?.code === card?.code)) {
      setSelectedCashMethod(card)
      setSelectedPaymentType(PaymentMethodSections.CARD)
    }
  }

  const onCardCvvChange = (card) => {
    setSelectedCashMethod(card)
    setSelectedPaymentType(PaymentMethodSections.CARD)
  }

  useEffect(() => {
    if (paymentUrl?.length > 0) {
      const paymentMethodOptions = getPaymentMethodOptions()
      navigation.navigate('BrowserView', {
        uri: paymentUrl,
        title: 'Payment',
        ...paymentMethodOptions,
        onNavigationStateChange: onWebViewStateChange
      })
      store.PaymentStore.clearPaymentState(true)
    }
  }, [paymentUrl])

  useEffect(() => {
    (async () => {
      setLoading(true)
      const isValid = await store.PaymentStore.validateDepositAmount()
      if (!isValid) {
        onBackPress()
      }
      setLoading(false)
    })()
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      onHardwareBackPress()
    })

    return unsubscribe
  }, [])

  const RecommendedSection = useMemo(() => recommendedPaymentMethodList?.length
    ? (
      <PayOption
        key={PaymentMethodSections.RECOMMENDED}
        title={'Recommended'}
        optionList={recommendedPaymentMethodList}
        onOptionPress={onRecommendedPress}
        type={PaymentMethodSections.RECOMMENDED}
        selectedCashMethod={selectedCashMethod}
        onInfoIconPress={onInfoIconPress}
        fluctuateOption={getFluctuateOptions(recommendedPaymentMethodList)}
        blockedOption={getBlockedOptions(recommendedPaymentMethodList)}
        showProcessingFees={ selectedPaymentType !== PaymentMethodSections.CARD && isRecommendedSelected()}
        recommendedPaymentType={processingPaymentMethodForRecommended}
      />
    )
    : null, [recommendedPaymentMethodList, isDark, selectedCashMethod])

  const UpiSection = useMemo(() => {
    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.UPI_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierAddUpi')
    }

    return recommendedUpiList?.length
      ? (
        <PayOption
          key={PaymentMethodSections.UPI}
          title={'Pay By Any UPI App'}
          iconName='upi_logo'
          onMorePress={onMorePress}
          optionList={recommendedUpiList}
          onOptionPress={onAvailableAppUpiPress}
          type={PaymentMethodSections.UPI}
          fluctuateOption={getFluctuateOptions(recommendedUpiList)}
          blockedOption={getBlockedOptions(recommendedUpiList)}
          showViewAll={upiList.length > recommendedUpiList.length}
          selectedCashMethod={selectedCashMethod}
          onInfoIconPress={onInfoIconPress}
          showProcessingFees={selectedPaymentType === PaymentMethodSections.UPI || processingPaymentMethodForRecommended === PaymentMethodModes.UPI }
        />
      )
      : null
  }, [upiList, isDark, selectedCashMethod])

  const InternetBankingSection = useMemo(() => {

    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.NET_BANKING_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierNetBanking')
    }

    return recommendedNetBankingList?.length
      ? (
        <PayOption
          key={PaymentMethodSections.NETBANKING}
          title={'Net Banking'}
          onMorePress={onMorePress}
          optionList={recommendedNetBankingList}
          onOptionPress={onNetBankingPress}
          type={PaymentMethodSections.NETBANKING}
          fluctuateOption={getFluctuateOptions(recommendedNetBankingList)}
          blockedOption={getBlockedOptions(recommendedNetBankingList)}
          showViewAll={bankList.length > recommendedNetBankingList.length}
          selectedCashMethod={selectedCashMethod}
          onInfoIconPress={onInfoIconPress}
          showProcessingFees={selectedPaymentType === PaymentMethodSections.NETBANKING || processingPaymentMethodForRecommended === PaymentMethodModes.NETBANKING }
        />
      )
      : null
  }, [recommendedNetBankingList, isDark, selectedCashMethod])

  const WalletSection = useMemo(() => {
    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.WALLETS_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierWalletList')
    }
    return recommendedWalletList?.length
      ? (
        <PayOption
          key={PaymentMethodSections.WALLET}
          title={'Wallets'}
          onMorePress={onMorePress}
          optionList={recommendedWalletList}
          onOptionPress={onWalletPress}
          type={PaymentMethodSections.WALLET}
          fluctuateOption={getFluctuateOptions(recommendedWalletList)}
          blockedOption={getBlockedOptions(recommendedWalletList)}
          showViewAll={walletsList.length > recommendedWalletList.length}
          selectedCashMethod={selectedCashMethod}
          onInfoIconPress={onInfoIconPress}
          showProcessingFees={selectedPaymentType === PaymentMethodSections.WALLET || processingPaymentMethodForRecommended === PaymentMethodModes.WALLET}
        />
      )
      : null
  }, [walletsList, isDark, selectedCashMethod])

  const CardSection = useMemo(() => {
    const { paymentModesLowSuccessRate } = store.AppStaticConfigStore.cashierConfig

    const blockedCards = (savedCardsList || []).filter(card =>
      card?.transactionSuccessRate === TransactionSuccessRate.DOWN ||
      paymentModesLowSuccessRate?.includes(PaymentMethodSections.CARD)
    ).map(card => card?.cardNo || card?.name || '')

    const fluctuateCards = (savedCardsList || []).filter(card =>
      card?.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
    ).map(card => card?.cardNo || card?.name || '')

    const singularCheckFluctuate = fluctuateCards?.length > 1 ? 'are' : 'is'
    const blockedOptionTextFluctuate = getBlockedOptionText(fluctuateCards)

    const singularCheck = blockedCards?.length > 1 ? 'are' : 'is'
    const blockedOptionText = getBlockedOptionText(blockedCards)

    const isSelectedCardFluctuating = fluctuateCards.includes(selectedCashMethod?.cardNo || selectedCashMethod?.name || '')

    let finalMessage = ''
    if (blockedCards?.length && !isSelectedCardFluctuating && !selectedCashMethod?.cardNo) {
      finalMessage = `${blockedOptionText} ${singularCheck} currently unavailable. Please choose another option to complete your payment.`
    }
    if (fluctuateCards?.length && isSelectedCardFluctuating) {
      const fluctuateMessage = `${blockedOptionTextFluctuate} ${singularCheckFluctuate} currently experiencing low success rates. We recommend using an alternative method for a smoother experience.`
      finalMessage = finalMessage ? `${finalMessage}\n\n${fluctuateMessage}` : fluctuateMessage
    }

    return (
      <Fragment key={'CardSection'}>
        <CustomText style={styles.CommonTitle}>{'Credit & Debit Cards'}</CustomText>
        <View style={styles.SaveCardSectionContainer}>
          {(savedCardsList?.length) ? <AddedCardList onPayPress={onSavedCardPress} cards={savedCardsList} onDeleteCard={onDeleteCard} deletingCard={deletedCard} onCardCvvChange={onCardCvvChange} selectedCashMethod={selectedCashMethod} /> : null}
          {processingPaymentMethodForCards && selectedCashMethod
            ? (
              <ProcessingFeeStrip containerStyle={styles.StripContainer} cashMethod={processingPaymentMethodForCards} onInfoIconPress={onInfoIconPress} />
            )
            : null}
          {finalMessage
            ? (
              <View style={styles.NoteContainer}>
                <CustomText style={styles.Note}>{finalMessage}</CustomText>
              </View>
            )
            : null}
          <AddNewButton
            onPress={() => navigation.navigate('CashierAddCard')}
            title={isPayU ? 'PAY VIA CARD' : 'Add Credit & Debit Cards'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Visa, Master Card, Rupay'}
            showDashLine={savedCardsList?.length > 0}
          />
        </View>
      </Fragment>
    )
  }, [savedCardsList, isDark, selectedCashMethod, deletedCard])

  const membershipExpiryTime = membershipExpiryDate ? Math.max(new Date(membershipExpiryDate).getTime(), Date.now()) : Date.now()

  const VIPMembershipAmount = useMemo(() => (
    <Fragment key={'VIPMembershipAmount'}>
      <CustomView style={styles.HeaderContainer}>
        <CustomText style={styles.CommonTitle}>{'ALL-IN CLUB Membership'}</CustomText>
        <CustomText style={styles.CommonTitle}>₹{ addCommasToNumber(selectedAicPackage?.discountedPrice)}</CustomText>
      </CustomView>
      <CustomView style={styles.TileContainer}>
        <CustomView style={styles.LeftContainer}>
          <CustomView style={styles.InfoContent}>
            <CustomView style={styles.AicContent}>
              <CustomText style={styles.AllInText}>ALL-IN </CustomText>
              <CustomText style={styles.ClubText}>CLUB</CustomText>
            </CustomView>
            <CustomText style={styles.UserName}>{fullName}</CustomText>
          </CustomView>

          <CustomText style={styles.PlanValidity}>{`${selectedAicPackage?.packageName} Plan - ${getFormattedDate(membershipExpiryTime, DATE_FORMAT.Do_MMM)} - ${getFormattedDate(selectedAicPackage?.validUpto, DATE_FORMAT.Do_MMM)}`}</CustomText>
        </CustomView>

        <CustomImage source={getImage('image_aic_logo')} style={styles.AicLogoStyle} />
        <CustomImage source={getImage('image_aic_lines_down')} resizeMode='stretch' style={styles.AicLinesBgStyle} />
      </CustomView>
    </Fragment>
  ), [])

  const renderPaymentMethodSections = (section) => {
    switch (section.type) {
      case PaymentMethodSections.AIC:
        return VIPMembershipAmount

      case PaymentMethodSections.RECOMMENDED:
        return RecommendedSection

      case PaymentMethodSections.CARD:
        return CardSection

      case PaymentMethodSections.WALLET:
        return WalletSection

      case PaymentMethodSections.UPI:
        return UpiSection

      case PaymentMethodSections.NETBANKING:
        return InternetBankingSection
    }

    return null
  }

  if (isPaymentInitiateFailed) {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Add Cash'} />
        <View style={styles.SdkInitiateFailedContainer}>
          <CustomText style={styles.SdkInitiateFailedText}>Failed to initiate payment. Please retry</CustomText>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={() => initiatePaymentSDK(true)}>
            <CustomText style={styles.ButtonText}>RETRY</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  }

  const onBreakupModalHide = () => {
    setShowDepositBreakupModal(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={isDepositInitiated ? 'Payment Status' : 'Payment Method'}
        showBackButton={!isDepositInitiated}
        onBackButtonPress={onBackPress}
      />
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {depositInProcess || isDepositInitiated ? (
            <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
          ) : (
            <>
              <View style={styles.headerContainer}>
                <CustomText style={styles.HeaderText}>Amount to be added</CustomText>
                <View style={styles.FlexGap} />
                <CustomText style={styles.HeaderPaymentText}>₹{addCommasToNumber(amount)}</CustomText>
              </View>

              <ScrollView style={styles.InnerContainer} keyboardShouldPersistTaps="handled">
                <View style={styles.PageContainer}>{paymentMethodSections.map((item) => renderPaymentMethodSections(item))}</View>
                {showTotalPaybleAmount && <View style={evaluateBottomSpace} />}
              </ScrollView>
              {gstApplicableOnDeposit ? (
                <TotalAmountBottomSheetGst
                  paymentMethod={paymentMethodForBottomSheet}
                  show={showTotalPaybleAmount}
                  onDepositPress={handleDeposit}
                  setBottomSpace={setBottomSpace}
                  onInfoIconPress={onInfoIconPress}
                />
              ) : (
                <TotalAmountBottomSheet
                  paymentMethod={paymentMethodForBottomSheet}
                  show={showTotalPaybleAmount}
                  onDepositPress={handleDeposit}
                  setBottomSpace={setBottomSpace}
                  onInfoIconPress={onInfoIconPress}
                />
              )}
              {renderGstFreeDetails()}
              <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />
            </>
          )}
        </>
      )}
    </View>
  )
})
