import React, { useCallback, useEffect, useState } from 'react'
import { Keyboard, ScrollView, Text, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, Device, images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { DialogStatus, PaymentMethods, PaymentModes, SNACKBAR_STATUS, TransactionSuccessRate } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { Juspay } from '@services'
import { useTheme } from '@theme'

import { AddedCardList, AddNewButton, PayOption } from './compoennts'

import { makeStyles } from './cashier-add-cash-method.styles'

const InternetBanking = [
  { img: images['image_axis'], name: 'AXIS', code: 'NB_AXIS', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_icici'], name: 'ICICI', code: 'NB_ICICI', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_kotak'], name: 'KOTAK', code: 'NB_KOTAK', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_yes'], name: 'YES', code: 'NB_YESB', transactionSuccessRate: TransactionSuccessRate.GOOD },
  // { img: images['image_sbi'], name: 'SBI', alternateName: 'State Bank of India', code: 'NB_SBI', transactionSuccessRate: TransactionSuccessRate.GOOD },
]

const ScreenId = 'Cashier.AddCashMethod'

export interface CashierAddCashMethodProps {}

const getBlockedOptions = (list) => {
  return ((list || []).filter(option => ([TransactionSuccessRate.DOWN].includes(option.transactionSuccessRate))) || []).map(option => (option.name))
}

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const juspay = Juspay.getInstance()

  const [isLoading, setLoading] = useState(false)
  const [isJuspayInitiateFailed, setJuspayInitiateFailedStatus] = useState(false)
  const [depositInProcess, setDepositProcessStatus] = useState(false)

  const { amount, paymentMethods, paymentUrl, paymentParameters, selectedPaymentMode, juspayCustomerId, availableApps, appliedDepositCode } = store.PaymentStore

  const { cardStore, netBankingStore, walletStore } = paymentMethods
  const isPayU = selectedPaymentMode === PaymentModes.PAYU
  const isJuspayMode = selectedPaymentMode === PaymentModes.JUSPAY
  const paytmWallet = ((walletStore.walletsList || []).filter(({ name }) => (name || '').toLowerCase().includes('paytm')) || [])[0]
  const isPaytmAppExist = ((availableApps || []).filter(({ appName }) => (appName || '').toLowerCase().includes('paytm')) || [])[0]

  const initiateHyperSdk = async (withLoader = false) => {
    if (withLoader) setLoading(true)
    const { status = '' } = await juspay.initiateHyperSdk(juspayCustomerId)
    setJuspayInitiateFailedStatus(status !== 'success')
    if (withLoader) setLoading(false)
    return true
  }

  const juspayErrorListener = useCallback(({ juspayError, isAborted }) => {
    store.PaymentStore.clearPaymentState(false, isAborted)
    store.ToasterStore.showSnackbar({
      id: ScreenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'accountApi.juspayError',
      dynamicValues: { juspayError }
    })
  }, [])

  const juspaySuccessListener = useCallback((payload) => {
    store.PaymentStore.clearPaymentState(true)
    store.PaymentStore.updateTransactionId(payload.orderId)
    navigation.navigate('CashierPaymentStatus')
  }, [])

  useEffect(() => {
    (async () => {
      setLoading(true)
      juspay.init(juspayErrorListener, juspaySuccessListener)
      const paymentMode = await store.PaymentStore.getPaymentStoreData(ScreenId)
      if (PaymentModes.JUSPAY === paymentMode) {
        await initiateHyperSdk()
        const { availableApps = [] } = await juspay.getAvailableApps()
        store.PaymentStore.updateAvailableApps(availableApps)
      }
      setLoading(false)
    })()
    return juspay.terminate
  }, [])

  useEffect(() => {
    netBankingStore.bankList.forEach((bank) => {
      const { label, value, transactionSuccessRate } = bank
      InternetBanking.forEach((quickBank) => {
        if (((label || '').toUpperCase()).includes(quickBank.name.toUpperCase())) {
          quickBank.code = value
          quickBank.transactionSuccessRate = transactionSuccessRate
        }
        return true
      })
      return true
    })
  }, [netBankingStore.lastUpdatedTimeStamp])

  const onDeposit = async (cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
    setDepositProcessStatus(true)
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_REQUESTED, store.AuthStore, {
      clicked_item_text: 'Add Cash',
      selected_amount: amount,
      deposit_code: appliedDepositCode || ''
    })
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await store.PaymentStore.depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && isJuspayMode) {
      await cb?.(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onNetBankingPress = async (bank) => {
    if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(bank)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: bank?.name || PaymentMethods.NETBANKING,
        selected_amount: amount,
        payment_method: PaymentMethods.NETBANKING,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.netBanking(orderId, clientAuthToken, bank.code)
    })
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) store.PaymentStore.updateSelectedWallet(wallet)
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: wallet?.name || PaymentMethods.WALLET,
        selected_amount: amount,
        payment_method: PaymentMethods.WALLET,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.wallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const onSavedCardPay = async (card) => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: card?.name || PaymentMethods.CARD,
        selected_amount: amount,
        payment_method: PaymentMethods.CARD,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.savedCard(orderId, clientAuthToken, card.cvv, card.paymentOptionId, card.cardNo)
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
            setDepositProcessStatus(true)
            const deleted = await store.PaymentStore.deleteCard(ScreenId, paymentOptionId)
            if (deleted) {
              await store.PaymentStore.getPaymentStoreData(ScreenId)
            }
            setDepositProcessStatus(false)
          }
        },
      ]
    })

    // await deleteCard()
  }

  const onAvailableAppUpiPress = async (app) => {
    store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: app?.name || PaymentMethods.UPI,
        selected_amount: amount,
        payment_method: PaymentMethods.UPI,
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      return juspay.upiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  const onPaytmAllInOne = async () => {
    trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore,
      {
        clicked_item_text: 'Pay',
        selected_amount: amount,
        payment_method: 'PayTM',
        deposit_code: appliedDepositCode || ""
      }
    )
    await onDeposit(async (clientAuthToken, orderId) => {
      const { status } = await juspay.isAppReady()
      if (status) {
        await juspay.paytmAllInOne(orderId, clientAuthToken, true)
      } else {
        return await juspay.wallet(orderId, clientAuthToken, paytmWallet?.code)
      }
      return true
    })
  }

  const getPaymentFormData = () => {
    const formBody = []
    for (const key in paymentParameters) {
      if (paymentParameters[key]) {
        const encodedKey = encodeURIComponent(key)
        const encodedValue = encodeURIComponent(paymentParameters[key])
        formBody.push(encodedKey + "=" + encodedValue)
      }
    }
    return formBody.join("&")
  }

  const onWebViewStateChange = (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if (currentWebViewUrl.includes(config.PAYMENT_RETURN_URL)) {
      const popAction = StackActions.pop(1)
      navigation.dispatch(popAction)
      navigation.navigate('CashierPaymentStatus')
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
      paymentMethodOptions['headers'] = { "Content-Type": "application/x-www-form-urlencoded" }
      paymentMethodOptions['body'] = formData
      paymentMethodOptions['onBackButtonPress'] = onPayUWebBackPress
    }
    return paymentMethodOptions
  }

  useEffect(() => {
    if (paymentUrl.length > 0) {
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

  if (isJuspayInitiateFailed) {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Add Cash'} />
        <View style={styles.SdkInitiateFailedContainer}>
          <Text>Failed to initiate payment. Please retry</Text>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={() => initiateHyperSdk(true)} >
            <Text style={styles.ButtonText}>RETRY</Text>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  }

  const cardPaymentMethod = (title = '') => {
    return (
      <>
        <Text style={styles.SectionTitleText}>{title}</Text>
        <View style={styles.SaveCardSectionContainer}>
          <AddedCardList
            onPayPress={onSavedCardPay}
            cards={cardStore.cardList}
            onDeleteCard={onDeleteCard}
          />
          <AddNewButton
            onPress={() => { navigation.navigate('CashierAddCard') }}
            title={isPayU ? 'PAY VIA CARD' : 'ADD NEW CARD'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Save and pay via cards'}
            iconList={[
              { name: 'image_visa', height: 12, width: 37 },
              { name: 'image_master', height: 18, width: 30 },
              { name: 'image_amax', height: 24, width: 24 }
            ]}
          />
        </View>
      </>
    )
  }

  const recommendedSection = () => {
    return (
      <>
        <Text style={styles.SectionTitleText}>RECOMMENDED</Text>
        <View style={styles.RecommendedContainer}>
          <View style={styles.MoreOptionWrapper}>
            <View style={styles.RecommendedImageContainer}>
              <CustomImage source={images['image_paytm']} style={styles.PaytmLogo}/>
            </View>
            <CustomTouchableOpacity style={styles.QuickPayButton} onPress={onPaytmAllInOne}>
              <Text style={styles.QuickPayButtonText}>Pay</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Add Cash'} />
      {isLoading ? (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      ) : (
        <>
          {depositInProcess && (
            <View style={styles.AbsoluteCenter}>
              <LoadProgress visible={true}/>
            </View>
          )}
          <View style={styles.AddAmountContainer}>
            <Text style={styles.AddAmountText}>Amount to be added</Text>
            <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
          </View>
          <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
            {Device.isAndroid && (isPaytmAppExist || paytmWallet) && (recommendedSection())}
            {cardStore.cardList && cardStore.cardList.length > 0 && cardPaymentMethod('VIEW SAVED CREDIT / DEBIT CARDS')}
            {availableApps?.length ? (
              <>
                <Text style={styles.SectionTitleText}>UPI</Text>
                <PayOption
                  onMorePress={() => { navigation.navigate('CashierAddUpi') }}
                  optionList={availableApps && (availableApps.map((app) => ({ ...app, name: app.appName }))).slice(0, 4)}
                  onOptionPress={onAvailableAppUpiPress}
                  blockedOption={getBlockedOptions(availableApps)}
                />
              </>
            ) : null}
            {walletStore?.walletsList?.length > 0 && (
              <>
                <Text style={styles.SectionTitleText}>WALLETS</Text>
                <PayOption
                  onMorePress={() => { navigation.navigate('CashierWalletList') }}
                  optionList={(walletStore.walletsList || []).slice(0, 4)}
                  onOptionPress={onWalletPress}
                  type={'wallet'}
                  blockedOption={getBlockedOptions((walletStore.walletsList || []).slice(0, 4))}
                />
              </>
            )}
            {cardStore.cardList && cardStore.cardList.length === 0 && cardPaymentMethod('CREDIT / DEBIT CARDS')}
            {InternetBanking?.length > 0 && (
              <>
                <Text style={styles.SectionTitleText}>NET BANKING</Text>
                <PayOption
                  onMorePress={() => { navigation.navigate('CashierNetBanking') }}
                  optionList={InternetBanking}
                  onOptionPress={onNetBankingPress}
                  blockedOption={getBlockedOptions(InternetBanking)}
                />
              </>
            )}
            <View style={styles.BottomSpace}/>
          </ScrollView>
        </>
      )}
    </View>
  )
})
