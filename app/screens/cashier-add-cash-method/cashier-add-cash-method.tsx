import React, { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { DialogStatus, PaymentMethods, PaymentMethodSections, PaymentModes, PaymentStatus, SNACKBAR_STATUS, UserActions } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { PaymentService, Logger } from '@services'
import { useTheme } from '@theme'

import { AddedCardList, AddNewButton, Loader, PayOption } from './compoennts'

import { makeStyles } from './cashier-add-cash-method.styles'
import { useDeposit } from './deposit-hook'

const ScreenId = 'Cashier.AddCashMethod'

export interface CashierAddCashMethodProps {}

const getBlockedOptions = (list) => {
  return (list || []).filter((option) => option.isDown).map((option) => option.name)
}

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(({ route }: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { goBackRoute, goBackRouteParams } = route?.params || {}

  const [isLoading, setLoading] = useState(false)
  const [isPaymentInitiateFailed, setPaymentInitiateFailedStatus] = useState(false)
  const {
    amount,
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
  } = store.PaymentStore

  const { depositInProcess, isDepositInitiated, onDeposit } = useDeposit()

  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  const initiatePaymentSDK = async (withLoader = false) => {
    if (withLoader) setLoading(true)
    const initiated = await PaymentService.initSDK(customerId)
    setPaymentInitiateFailedStatus(!initiated)
    if (withLoader) setLoading(false)
    return true
  }

  const onPaymentGatewayResponse = async (juspayResponse?: any) => {
    const status = await store.PaymentStore.getCurrentPaymentStatus(juspayResponse)
    if (juspayResponse?.errorMessage === UserActions.USER_ABORTED) {
      navigation.dispatch(StackActions.pop())
    } else {
      navigation.dispatch(StackActions.popToTop())
    }
    if (![PaymentStatus.SUCCESS, PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(status)) {
      store.PaymentStore.updateRedirectionParams({ goBackRoute, goBackRouteParams })
      navigation.navigate('Home')
    } else {
      navigation.navigate('CashierPaymentStatus', { goBackRoute, goBackRouteParams })
    }
  }

  const errorListener = useCallback(async (error) => {
    Logger.log(`Payment failed with - ${selectedPaymentMode}, got response: ${error?.customError}`)
    await store.PaymentStore.clearPaymentState(false)
    await onPaymentGatewayResponse(error)
  }, [])

  const successListener = useCallback(async (response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    await onPaymentGatewayResponse()
  }, [])

  const paymentMethodSections = useMemo(() => {
    const sections = []

    sections.push({ type: PaymentMethodSections.RECOMMENDED })
    savedCardsList?.length && sections.push({ type: PaymentMethodSections.CARD })
    sections.push({ type: PaymentMethodSections.UPI })
    !savedCardsList?.length && sections.push({ type: PaymentMethodSections.CARD })
    sections.push({ type: PaymentMethodSections.NETBANKING })
    sections.push({ type: PaymentMethodSections.WALLET })

    return sections
  }, [savedCardsList])

  const onNetBankingPress = async (bank) => {
    if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(bank)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: bank?.name || PaymentMethods.NETBANKING,
      selected_amount: amount,
      payment_method: PaymentMethods.NETBANKING,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(PaymentMethods.NETBANKING, async (clientAuthToken, orderId) => {
      return await PaymentService.payWithNetBanking(orderId, clientAuthToken, bank.code)
    })
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) store.PaymentStore.updateSelectedWallet(wallet)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: wallet?.name || PaymentMethods.WALLET,
      selected_amount: amount,
      payment_method: PaymentMethods.WALLET,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(PaymentMethods.WALLET, async (clientAuthToken, orderId) => {
      return await PaymentService.payWithWallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const onSavedCardPay = async (card) => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: card?.name || PaymentMethods.CARD,
      selected_amount: amount,
      payment_method: PaymentMethods.CARD,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(PaymentMethods.CARD, async (clientAuthToken, orderId) => {
      return await PaymentService.payWithCard(orderId, clientAuthToken, card)
    })
  }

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
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
        {
          actionText: 'YES',
          action: async () => {
            const deleted = await store.PaymentStore.deleteCard(paymentOptionId)
            if (deleted) {
              await store.PaymentStore.getPaymentStoreData()
            }
          },
        },
      ],
    })
  }

  const onAvailableAppUpiPress = async (app) => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: app?.name || PaymentMethods.UPI,
      selected_amount: amount,
      payment_method: PaymentMethods.UPI,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(PaymentMethods.UPI, async (clientAuthToken, orderId) => {
      return PaymentService.payWithUpiIntent(orderId, clientAuthToken, app)
    })
  }

  const onPaytmAllInOne = async () => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: 'Pay',
      selected_amount: amount,
      payment_method: 'PayTM',
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(PaymentMethods.WALLET, async (clientAuthToken, orderId) => {
      return await PaymentService.payWithWallet(orderId, clientAuthToken, 'PAYTM')
    })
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
      paymentMethodOptions['method'] = 'POST'
      paymentMethodOptions['headers'] = { 'Content-Type': 'application/x-www-form-urlencoded' }
      paymentMethodOptions['body'] = formData
      paymentMethodOptions['onBackButtonPress'] = onPayUWebBackPress
    }
    return paymentMethodOptions
  }

  const onRecommendedPress = (recommendedItem) => {
    if (recommendedItem.type === 'wallet') {
      if (recommendedItem.code.to === 'PAYTM') {
        onPaytmAllInOne()
      } else {
        onWalletPress(recommendedItem)
      }
    } else if (recommendedItem.type === 'netbanking') {
      onNetBankingPress(recommendedItem)
    } else if (recommendedItem.type === 'upi') {
      onAvailableAppUpiPress(recommendedItem)
    }
  }

  useEffect(() => {
    if (paymentUrl?.length > 0) {
      const paymentMethodOptions = getPaymentMethodOptions()
      navigation.navigate('BrowserView', {
        uri: paymentUrl,
        title: 'Payment',
        ...paymentMethodOptions,
        onNavigationStateChange: onWebViewStateChange,
      })
      store.PaymentStore.clearPaymentState(true)
    }
  }, [paymentUrl])

  useEffect(() => {
    (async () => {
      setLoading(true)
      const paymentMode = await store.PaymentStore.getPaymentStoreData()
      PaymentService.init(paymentMode, errorListener, successListener)
      await initiatePaymentSDK()
      const upiList = await PaymentService.getAvailableUpiApps()
      store.PaymentStore.updateUpiList(upiList)
      setLoading(false)
    })()
    return PaymentService.terminate()
  }, [])

  const RecommendedSection = useMemo(() => {
    return recommendedPaymentMethodList?.length ? (
      <PayOption
        key={PaymentMethodSections.RECOMMENDED}
        title={'Recommended'}
        optionList={recommendedPaymentMethodList}
        onOptionPress={onRecommendedPress}
        type={PaymentMethodSections.RECOMMENDED}
      />
    ) : null
  }, [recommendedPaymentMethodList, isDark])

  const UpiSection = useMemo(() => {
    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.UPI_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierAddUpi')
    }

    return recommendedUpiList?.length ? (
      <PayOption
        key={PaymentMethodSections.UPI}
        title={'UPI'}
        onMorePress={onMorePress}
        optionList={recommendedUpiList}
        onOptionPress={onAvailableAppUpiPress}
        type={PaymentMethodSections.UPI}
        blockedOption={getBlockedOptions(recommendedUpiList)}
        showViewAll={upiList.length > recommendedUpiList.length}
      />
    ) : null
  }, [upiList, isDark])

  const InternetBankingSection = useMemo(() => {

    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.NET_BANKING_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierNetBanking')
    }

    return recommendedNetBankingList?.length ? (
      <PayOption
        key={PaymentMethodSections.NETBANKING}
        title={'Net Banking'}
        onMorePress={onMorePress}
        optionList={recommendedNetBankingList}
        onOptionPress={onNetBankingPress}
        type={PaymentMethodSections.NETBANKING}
        blockedOption={getBlockedOptions(recommendedNetBankingList)}
        showViewAll={bankList.length > recommendedNetBankingList.length}
      />
    ) : null
  }, [recommendedNetBankingList, isDark])

  const WalletSection = useMemo(() => {
    const onMorePress = () => {
      trackEventCleverTap(TRACK_EVENTS.WALLETS_VIEW_ALL_CLICKED, store.AuthStore)
      navigation.navigate('CashierWalletList')
    }
    return recommendedWalletList?.length ? (
      <PayOption
        key={PaymentMethodSections.WALLET}
        title={'Wallets'}
        onMorePress={onMorePress}
        optionList={recommendedWalletList}
        onOptionPress={onWalletPress}
        type={PaymentMethodSections.WALLET}
        blockedOption={getBlockedOptions(recommendedWalletList)}
        showViewAll={walletsList.length > recommendedWalletList.length}
      />
    ) : null
  }, [walletsList, isDark])

  const CardSection = useMemo(() => {
    return (
      <Fragment key={'CardSection'}>
        <CustomText style={styles.CommonTitle}>{`Credit & Debit Cards`}</CustomText>
        <View style={styles.SaveCardSectionContainer}>
          {savedCardsList?.length ? <AddedCardList onPayPress={onSavedCardPay} cards={savedCardsList} onDeleteCard={onDeleteCard} /> : null}
          <AddNewButton
            onPress={() => navigation.navigate('CashierAddCard')}
            title={isPayU ? 'PAY VIA CARD' : 'Add Credit & Debit Cards'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Visa master card, Rupay, Diners Club'}
          />
        </View>
      </Fragment>
    )
  }, [savedCardsList, isDark])

  const renderPaymentMethodSections = (section) => {
    switch (section.type) {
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={isDepositInitiated ? 'Payment Status' : 'Payment Method' } />
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {(depositInProcess || isDepositInitiated) ? (
            <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
          ) : (
            <>
              <View style={styles.headerContainer}>
                <CustomText style={styles.HeaderText}>Amount to be added</CustomText>
                <CustomText style={styles.HeaderText}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
              </View>

              <ScrollView style={styles.InnerContainer}>
                {paymentMethodSections.map((item) => renderPaymentMethodSections(item))}
                <View style={styles.BottomSpace} />
              </ScrollView>
            </>
          )}
        </>
      )}
    </View>
  )
})
