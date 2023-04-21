import React, { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { DialogStatus, PaymentMethods, PaymentModes, SNACKBAR_STATUS, TransactionSuccessRate } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { PaymentService, Logger } from '@services'
import { useTheme } from '@theme'

import { AddedCardList, AddNewButton, Loader, PayOption } from './compoennts'

import { makeStyles } from './cashier-add-cash-method.styles'
import { useDeposit } from './deposit-hook'

const ScreenId = 'Cashier.AddCashMethod'
enum PAYMENT_METHODS_SECTIONS {
  RECOMMENDED,
  CARD,
  WALLET,
  UPI,
  NET_BANKING
}

export interface CashierAddCashMethodProps {}

const getBlockedOptions = (list) => {
  return ((list || [])
    .filter((option) => [TransactionSuccessRate.DOWN].includes(option.transactionSuccessRate)))
    .map((option) => option.name)
}

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(({ route }: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const [isLoading, setLoading] = useState(false)
  const [isPaymentInitiateFailed, setPaymentInitiateFailedStatus] = useState(false)
  const { amount, paymentUrl, pendingPaymentsData, selectedPaymentMode, customerId, availableApps, appliedDepositCode, walletsList, cardList, bankList, lastBankUpdatedTimeStamp } = store.PaymentStore
  const { recommendedPaymentModes, recommendedWalletCount, recommendedUpiCount } = store.AppStaticConfigStore.cashierConfig || {}
  const { depositInProcess, onDeposit } = useDeposit()

  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  const initiatePaymentSDK = async (withLoader = false) => {
    if (withLoader) setLoading(true)
    const initiated = await PaymentService.initSDK(customerId)
    setPaymentInitiateFailedStatus(!initiated)
    if (withLoader) setLoading(false)
    return true
  }

  const errorListener = useCallback(({ customError, isAborted, payload }) => {
    Logger.log(`Payment failed with - ${selectedPaymentMode}, got response: ${customError}`)
    store.PaymentStore.clearPaymentState(false, isAborted)
    store.PaymentStore.updateTransactionId(payload?.orderId)
    navigation.navigate('CashierPaymentStatus', { goBackRoute: route?.params?.goBackRoute })
  }, [])

  const successListener = useCallback((response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    store.PaymentStore.updateTransactionId(response.orderId)
    navigation.navigate('CashierPaymentStatus', { goBackRoute: route?.params?.goBackRoute })
  }, [])

  const recommendedMethods = useMemo(() => {
    const genericMethods = []
    recommendedPaymentModes.generic.forEach(option => {
      const optionKey = option.key.toUpperCase()
      if (option.type === 'wallet') {
        const wallet = walletsList?.find(wallet => wallet.name?.toUpperCase().includes(optionKey))
        if (wallet) {
          genericMethods.push({ ...option, ...wallet })
        }
      } else if (option.type === 'netbanking') {
        const bank = bankList?.find(bank => bank.label?.toUpperCase().includes(optionKey))
        if (bank) {
          genericMethods.push({ ...option, ...bank })
        }
      } else if (option.type === 'upi') {
        const upiApp = availableApps?.find(upiApp => upiApp.label?.toUpperCase().includes(optionKey))
        if (upiApp) {
          genericMethods.push({ ...option, ...upiApp })
        }
      }
    })
    return genericMethods

  }, [recommendedPaymentModes, walletsList, bankList, availableApps])

  const internetBanking = useMemo(() => {

    return recommendedPaymentModes?.netBanking.map(option => {
      const bank = bankList.find(bank => ((bank.label || '').toUpperCase()).includes(option.name.toUpperCase()))
      if (bank) {
        const { value, transactionSuccessRate } = bank
        option.code = value
        option.transactionSuccessRate = transactionSuccessRate
      }
      return {
        ...option,
        img: images[option.imageId]
      }
    })

  }, [lastBankUpdatedTimeStamp, recommendedPaymentModes?.netBanking])

  const paymentMethodSections = useMemo(() => {
    const sections = []

    sections.push({ type: PAYMENT_METHODS_SECTIONS.RECOMMENDED })
    cardList?.length && sections.push({ type: PAYMENT_METHODS_SECTIONS.CARD })
    sections.push({ type: PAYMENT_METHODS_SECTIONS.UPI })
    !cardList?.length && sections.push({ type: PAYMENT_METHODS_SECTIONS.CARD })
    sections.push({ type: PAYMENT_METHODS_SECTIONS.WALLET })
    sections.push({ type: PAYMENT_METHODS_SECTIONS.NET_BANKING })

    return sections
  }, [])

  const onNetBankingPress = async (bank) => {
    if (isPayU) store.PaymentStore.updateSelectedNetBankingOption({ ...bank, code: bank.code })
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: bank?.name || PaymentMethods.NETBANKING,
      selected_amount: amount,
      payment_method: PaymentMethods.NETBANKING,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(async (clientAuthToken, orderId) => {
      return await PaymentService.payWithNetBanking(orderId, clientAuthToken, bank.code)
    })
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) store.PaymentStore.updateSelectedWallet(wallet)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: wallet?.name || PaymentMethods.WALLET,
      selected_amount: amount,
      payment_method: PaymentMethods.WALLET,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(async (clientAuthToken, orderId) => {
      return await PaymentService.payWithWallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const onSavedCardPay = async (card) => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: card?.name || PaymentMethods.CARD,
      selected_amount: amount,
      payment_method: PaymentMethods.CARD,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(async (clientAuthToken, orderId) => {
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
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: app?.name || PaymentMethods.UPI,
      selected_amount: amount,
      payment_method: PaymentMethods.UPI,
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(async (clientAuthToken, orderId) => {
      return PaymentService.payWithUpiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  const onPaytmAllInOne = async () => {
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
      clicked_item_text: 'Pay',
      selected_amount: amount,
      payment_method: 'PayTM',
      deposit_code: appliedDepositCode || '',
    })
    await onDeposit(async (clientAuthToken, orderId) => {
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

  const onWebViewStateChange = (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if (currentWebViewUrl.includes(config.PAYMENT_RETURN_URL)) {
      const popAction = StackActions.pop(1)
      navigation.dispatch(popAction)
      navigation.navigate('CashierPaymentStatus', { goBackRoute: route?.params?.goBackRoute })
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
      const availableApps = await PaymentService.getAvailableUpiApps()
      store.PaymentStore.updateAvailableApps(availableApps)
      setLoading(false)
    })()
    return PaymentService.terminate()
  }, [])

  const RecommendedSection = useMemo(() => {
    return recommendedMethods?.length ? (
      <Fragment key={'RecommendedSection'}>
        <CustomText style={styles.CommonTitle}>Recommended</CustomText>
        <View style={styles.RecommendedContainer}>
          {recommendedMethods.map((method, index) => {
            return (
              <CustomTouchableOpacity key={`recommended-section-${index}`} style={styles.RecommendedItemContainer} onPress={() => onRecommendedPress(method)}>
                <View style={styles.RecommendedIconContainer}>
                  <CustomImage height={32} width={32} source={images[method.imageId]} resizeMode={'contain'}/>
                </View>
                <CustomText style={[styles.CommonText, styles.Flex]}>{method.displayName}</CustomText>
                {
                  method.balance
                    ? <CustomText style={styles.MoneyText}>₹{convertNumberToCommasKLC(method.balance, false, true)}</CustomText>
                    : null
                }
              </CustomTouchableOpacity>
            )
          })}
        </View>
      </Fragment>
    ) : null
  }, [recommendedMethods, isDark])

  const UpiSection = useMemo(() => {
    const availableAppsListFiltered = availableApps?.slice(0, recommendedUpiCount).map((app) => ({ ...app, name: app.appName }))
    return availableAppsListFiltered?.length ? (
      <Fragment key={'UpiSection'}>
        <CustomText style={styles.CommonTitle}>UPI</CustomText>
        <View style={styles.NetBankingContainer}>
          <PayOption
            onMorePress={() => navigation.navigate('CashierAddUpi')}
            optionList={availableAppsListFiltered}
            onOptionPress={onAvailableAppUpiPress}
            type={'upi'}
            blockedOption={getBlockedOptions(availableApps)}
            showViewAll={availableApps.length > availableAppsListFiltered.length}
          />
        </View>
      </Fragment>
    ) : null

  }, [availableApps, recommendedUpiCount, isDark])

  const InternetBankingSection = useMemo(() => {
    return internetBanking?.length ? (
      <Fragment key={'InternetBankingSection'}>
        <CustomText style={styles.CommonTitle}>Net Banking</CustomText>
        <View style={styles.NetBankingContainer}>
          <PayOption
            onMorePress={() => navigation.navigate('CashierNetBanking')}
            optionList={internetBanking}
            onOptionPress={onNetBankingPress}
            type={'netbanking'}
            blockedOption={getBlockedOptions(internetBanking)}
            showViewAll={bankList.length > internetBanking.length}
          />
        </View>
      </Fragment>
    ) : null
  }, [internetBanking, isDark])

  const WalletSection = useMemo(() => {
    const walletsListFiltered = (walletsList || []).slice(0, recommendedWalletCount)
    return walletsList?.length ? (
      <Fragment key={'WalletSection'}>
        <CustomText style={styles.CommonTitle}>Wallets</CustomText>
        <View style={styles.NetBankingContainer}>
          <PayOption
            onMorePress={() => navigation.navigate('CashierWalletList')}
            optionList={walletsListFiltered}
            onOptionPress={onWalletPress}
            type={'wallet'}
            blockedOption={getBlockedOptions(walletsListFiltered)}
            showViewAll={walletsList.length > recommendedWalletCount}
          />
        </View>
      </Fragment>
    ) : null
  }, [walletsList, recommendedWalletCount, isDark])

  const CardSection = useMemo(() => {
    return (
      <Fragment key={'CardSection'}>
        <CustomText style={styles.CommonTitle}>{`Cards & Debit Cards`}</CustomText>
        <View style={styles.SaveCardSectionContainer}>
          {cardList?.length ? <AddedCardList onPayPress={onSavedCardPay} cards={cardList} onDeleteCard={onDeleteCard} /> : null}
          <AddNewButton
            onPress={() => navigation.navigate('CashierAddCard')}
            title={isPayU ? 'PAY VIA CARD' : 'Add Credit & Debit Cards'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Visa master card, Rupay, Diners Club'}
          />
        </View>
      </Fragment>
    )
  }, [cardList, isDark])

  const renderPaymentMethodSections = (section) => {
    switch (section.type) {

      case PAYMENT_METHODS_SECTIONS.RECOMMENDED :
        return RecommendedSection

      case PAYMENT_METHODS_SECTIONS.CARD :
        return CardSection

      case PAYMENT_METHODS_SECTIONS.WALLET :
        return WalletSection

      case PAYMENT_METHODS_SECTIONS.UPI :
        return UpiSection

      case PAYMENT_METHODS_SECTIONS.NET_BANKING :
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
      <ScreenHeader title={'Payment Method'} />
      {
        isLoading ? (
          <Loader />
        ) : (
          <>
            {
              depositInProcess ? (
                <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
              ) : (
                <>
                  <View style={styles.headerContainer}>
                    <CustomText style={styles.HeaderText}>Amount to be added</CustomText>
                    <CustomText style={styles.HeaderText}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
                  </View>

                  <ScrollView style={styles.InnerContainer}>
                    {paymentMethodSections.map(item => renderPaymentMethodSections(item))}
                    <View style={styles.BottomSpace} />
                  </ScrollView>
                </>
              )}
          </>
        )}
    </View>
  )
})
