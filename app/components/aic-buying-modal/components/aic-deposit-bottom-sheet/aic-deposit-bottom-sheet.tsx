import React, { useCallback, useEffect, useState } from 'react'

import { CustomButton, CustomImage, CustomShimmerPlaceholder, CustomText, CustomTouchableOpacity, CustomView, ShimmerType } from '@components'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { AicPackageType, PaymentMethodModes, PaymentMethods, PaymentMethodSections, PaymentModes, PaymentStatus, SelectionPaymentType, TransactionSuccessRate, UserActions } from '@constants'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { Logger, PaymentService, SNACKBAR_STATUS } from '@services'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import { useDeposit } from '../../../../screens/cashier-add-cash-method/deposit-hook'
import { DepositBottomSheet } from '../../../../screens/cashier-add-cash/components/deposit-bottom-sheet'
import { makeStyles } from './aic-deposit-bottom-sheet.styles'

interface AicDepositBottomSheetProps {
  selectedAicPackage: AicPackageType
  onModalHide: FunctionType
  setShowBuyInModal: FunctionType
}

export const AicDepositBottomSheet: React.FC<AicDepositBottomSheetProps> = observer((props: AicDepositBottomSheetProps) => {
  const store = useStores()
  const { postAicSubscribe } = store.AICStore
  const { selectedAicPackage, onModalHide, setShowBuyInModal } = props
  const [buttonLoading, setButtonLoading] = useState(false)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const {
    appliedDepositCode,
    setUseWalletBalanceForAic,
    useWalletBalanceForAic,
    gatewayFee,
    upiList,
    bankList,
    walletsList,
    savedCardsList,
    selectedPaymentMode,
    aicMembershipDepositAmount
  } = store.PaymentStore

  const walletBalance = store.CashierStore.getWalletBalance

  const { lastPaymentMode, lastPaymentModeDetails } = gatewayFee

  const { showSnackbar } = store.ToasterStore

  const [isDepositLoading, setIsDepositLoading] = useState(false)
  const [paymentMode, setPaymentMode] = useState(null)
  const [paymentModeKey, setPaymentModeKey] = useState<PaymentMethodSections | null>(null)
  const [gatewayFeeComponent, setGatewayFeeComponent] = useState({})
  const [isLoading, setIsLoading] = useState(true)

  const { onDeposit } = useDeposit()

  const [cvv, setCvv] = useState('')
  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  const onPaymentGatewayResponse = async (juspayResponse?: any): Promise<void> => {
    const status = await store.PaymentStore.getCurrentPaymentStatus(juspayResponse)
    if (juspayResponse?.errorMessage === UserActions.USER_ABORTED) {
      navigation.dispatch(StackActions.pop())
    } else {
      navigation.dispatch(StackActions.popToTop())
    }
    if (![PaymentStatus.SUCCESS, PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(status)) {
      // store.PaymentStore.updateRedirectionParams({ goBackRoute, goBackRouteParams })
      navigation.navigate('Home')
    } else {
      store.CashierStore.removeTransactionIds([store.PaymentStore.paymentStatusInfo.txnid])
      store.CashierStore.removeTransactionData([store.PaymentStore.paymentStatusInfo.txnid])
      navigation.navigate('CashierPaymentStatus')
    }
    onModalHide()
  }

  const errorListener = useCallback(async (error) => {
    Logger.log(`Payment failed with - ${selectedPaymentMode}, got response: ${JSON.stringify(error)}`)
    await store.PaymentStore.clearPaymentState(false)
    await onPaymentGatewayResponse(error)
  }, [])

  const successListener = useCallback(async (response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    await onPaymentGatewayResponse()
  }, [])

  const { maxCap = 0 } = gatewayFeeComponent || {}
  const processingFeeActuallyPaid = +((aicMembershipDepositAmount * gatewayFeeComponent?.discFeeRate) / 100).toFixed(2)
  const processingFeeWithMaxCapCheck = processingFeeActuallyPaid > maxCap ? maxCap : processingFeeActuallyPaid
  const aicNetPayAmount = +(aicMembershipDepositAmount + processingFeeWithMaxCapCheck).toFixed()

  const aicEvent = (): void => {
    trackEventCleverTap(
      TRACK_EVENTS.AIC_PLAN_BS_JOIN_CLICKED,
      store.AuthStore,
      {
        curr_bal: walletBalance,
        plan_type: selectedAicPackage?.packageName,
        plan_value: selectedAicPackage?.discountedPrice,
        pb_wallet_checked: useWalletBalanceForAic,
        gateway_payable_amount: aicMembershipDepositAmount || 0
      }
    )
  }

  const getPaymentGatewayDetails = async (): Promise<void> => {
    try {
      const { customerId, paymentMode } = await store.PaymentStore.getPaymentStoreData()
      PaymentService.init(paymentMode, errorListener, successListener)
      await PaymentService.initSDK(customerId)
      const upiList = await PaymentService.getAvailableUpiApps()
      store.PaymentStore.updateUpiList(upiList)
    } catch (error) {
      Logger.log('Error while fetching payment store data', error)
    }
  }

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      const promise = [store.PaymentStore.getAddCashAmountSuggestions(true), getPaymentGatewayDetails()]
      await Promise.all(promise)
      setIsLoading(false)
    })()
    return PaymentService.terminate()
  }, [])

  const handleDeposit = async (): Promise<void | null> => {
    switch (paymentModeKey) {
      case PaymentMethodSections.UPI:
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.UPI,
          selected_amount: aicMembershipDepositAmount,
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
          selected_amount: aicMembershipDepositAmount,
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
          selected_amount: aicMembershipDepositAmount,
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
            selected_amount: aicMembershipDepositAmount,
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
  }, [bankList.length, upiList.length, walletsList.length, savedCardsList.length, lastPaymentMode])

  const getPaymentModeDetails = (): ObjectType => {
    const mode = getPaymentMode(lastPaymentMode, lastPaymentModeDetails, upiList, bankList, walletsList, savedCardsList)
    return { paymentMode: mode, paymentModeDeatils: lastPaymentModeDetails, paymentModeKey: lastPaymentMode }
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

  const getPaymentMode = (mode, modeDetails, upis, banks, wallets, savedCards): null | string => {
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

  const getGatewayFeeComponent = useCallback((paymentMethodKey, mode) => {
    if (!mode || !paymentMethodKey) return null
    return {
      discFeeRate: gatewayFee?.discFeeRate || 0,
      feeRate: gatewayFee?.feeRate || 0,
      maxCap: gatewayFee?.maxCap || 0
    }
  }, [gatewayFee])

  const onJoinNow = async (): Promise<void> => {
    setButtonLoading(true)
    if (useWalletBalanceForAic && aicMembershipDepositAmount <= 0) {
      aicEvent()
      const res = await postAicSubscribe(selectedAicPackage.packageId, selectedAicPackage.settingId)
      if (res) {
        navigation.navigate('AicCongratulationsScreen', { expiryDate: res.subscriptionEndDate, isRenew: res.type === 'renew' })
        onModalHide()
      }
    } else {
      await onAddCash(true)
    }
    setButtonLoading(false)
  }

  const onAddCash = async (changeMethod): Promise<void> => {
    if (!changeMethod) {
      setIsDepositLoading(true)
    }
    store.PaymentStore.updateDepositAmount(0)
    aicEvent()
    trackEventCleverTap(
      TRACK_EVENTS.DEPOSIT_ATTEMPT,
      store.AuthStore,
      {
        amount: aicMembershipDepositAmount,
        deposit_aic_membership_checked: true,
        aic_plan_type: selectedAicPackage?.packageName,
        plan_value: selectedAicPackage?.discountedPrice
      },
      true
    )
    if (changeMethod) {
      navigation.navigate('CashierAddCashMethod', { goBackCallback: () => setShowBuyInModal(true) })
      setShowBuyInModal(false)
      return
    }
    await handleDeposit()
    setIsDepositLoading(false)
  }

  const showShimmer = isLoading && aicMembershipDepositAmount > 0

  return (
    <CustomView style={styles.MainView}>
      {walletBalance > 0 && (
        <CustomTouchableOpacity style={styles.FullAmountBox} onPress={() => setUseWalletBalanceForAic(!useWalletBalanceForAic)}>
          <CustomView style={styles.TopContent}>
            <CustomView style={styles.LeftContent}>
              <CustomImage style={styles.IconStyles} source={getImage(useWalletBalanceForAic ? 'image_aic_radio_checked' : 'image_aic_radio_unchecked')} />
              <CustomView>
                <CustomView style={styles.PBWalletBalance}>
                  <CustomText style={styles.TextStyle1}>Use my </CustomText>
                  <CustomImage source={getImage('image_cashier_wallet')} style={styles.IconStyles} resizeMode={'stretch'} />
                  <CustomText style={styles.TextStyle1}> PB Wallet balance </CustomText>
                </CustomView>
                <CustomText style={styles.TextStyle2}>{`Current Balance - ₹${walletBalance}`}</CustomText>
              </CustomView>
            </CustomView>
            <CustomText style={styles.TextStyle3}>{`₹${Math.min(walletBalance, selectedAicPackage?.discountedPrice)}`}</CustomText>
          </CustomView>
        </CustomTouchableOpacity>
      )}

      {showShimmer && <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />}

      {!showShimmer && (((aicMembershipDepositAmount <= 0) || !paymentMode)
        ? (<CustomView style={styles.BottomContent}>
          <CustomButton
            title={'JOIN NOW'}
            type="solid"
            isLoading={buttonLoading}
            style={styles.ButtonStyle}
            titleStyle={styles.ButtonTextStyle}
            onPress={onJoinNow}
            disabled={buttonLoading}
          />
        </CustomView>)
        : (
          <DepositBottomSheet
            paymentMode={paymentMode}
            onDepositPress={() => onAddCash(false)}
            cvvLessSupport={paymentMode?.cvvLessSupport}
            showCvv={paymentModeKey === PaymentMethodSections.CARD && !paymentMode?.cvvLessSupport} setCvv={setCvv}
            onPayUsingPress={() => onAddCash(true)}
            netPayAmount={aicNetPayAmount}
            gstBonus={0}
            show={!!paymentMode}
            isPaymentEnabled = {!(paymentModeKey === PaymentMethodSections.CARD && (paymentMode?.cvvLessSupport ? false : !cvv))}
            isValidDepositAmount = {true}
            isDepositLoading={isDepositLoading}
            containerStyle={styles.PaymentBottomSheet}
          />
        ))}
    </CustomView>
  )
})
