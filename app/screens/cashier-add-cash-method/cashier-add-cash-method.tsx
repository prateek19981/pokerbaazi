import React, { useCallback, useEffect, useState } from 'react'
import { Keyboard, ScrollView, Text, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, Device, images, trackCustomEvent, TRACK_EVENTS } from '@utils'
import { DialogStatus, PaymentMethods, PaymentModes, SNACKBAR_STATUS, TransactionSuccessRate } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { Juspay } from '@services'

import { AddedCardList, AddNewButton, PayOption } from './compoennts'

import { makeStyles } from './cashier-add-cash-method.styles'
import { useTheme } from '@theme'

const InternetBanking = [
  { img: images['image_axis'], name: 'AXIS', code: 'NB_AXIS', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_icici'], name: 'ICICI', code: 'NB_ICICI', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_kotak'], name: 'KOTAK', code: 'NB_KOTAK', transactionSuccessRate: TransactionSuccessRate.GOOD },
  { img: images['image_sbi'], name: 'SBI', alternateName: 'State Bank of India', code: 'NB_SBI', transactionSuccessRate: TransactionSuccessRate.GOOD },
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
  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [isLoading, setLoading] = useState(false)
  const [isJuspayInitiateFailed, setJuspayInitiateFailedStatus] = useState(false)
  const [depositInProcess, setDepositProcessStatus] = useState(false)

  const {
    amount,
    depositCash,
    paymentMethods,
    getPaymentStoreData,
    updateSelectedPaymentMethod,
    paymentUrl,
    paymentParameters,
    clearPaymentState,
    selectedPaymentMode,
    updateAppliedDepositCode,
    juspayCustomerId,
    availableApps,
    updateAvailableApps,
    updateTransactionId,
    updateSelectedNetBankingOption,
    updateSelectedWallet,
    deleteCard,
    appliedDepositCode
  } = rootStore.PaymentStore
  const { showSnackbar } = rootStore.ToasterStore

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
    clearPaymentState(false, isAborted)
    showSnackbar({
      id: ScreenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'accountApi.juspayError',
      dynamicValues: { juspayError }
    })
  }, [])

  const juspaySuccessListener = useCallback((payload) => {
    clearPaymentState(true)
    updateTransactionId(payload.orderId)
    navigation.navigate('CashierPaymentStatus')
  }, [])

  useEffect(() => {
    (async () => {
      setLoading(true)
      juspay.init(juspayErrorListener, juspaySuccessListener)
      const paymentMode = await getPaymentStoreData(ScreenId)
      if (PaymentModes.JUSPAY === paymentMode) {
        await initiateHyperSdk()
        const { availableApps = [] } = await juspay.getAvailableApps()
        updateAvailableApps(availableApps)
      }
      setLoading(false)
    })()
    return juspay.terminate
  }, [])

  useEffect(() => {
    netBankingStore.bankList.map((bank) => {
      const { label, value, transactionSuccessRate } = bank
      InternetBanking.map((quickBank, index) => {
        const isAlternateName = quickBank.alternateName && ((label || '').toUpperCase()).includes(quickBank.alternateName.toUpperCase())
        if (((label || '').toUpperCase()).includes(quickBank.name.toUpperCase()) || isAlternateName) {
          InternetBanking[index].code = value
          InternetBanking[index].transactionSuccessRate = transactionSuccessRate
        }
        return true
      })
      return true
    })
  }, [netBankingStore.lastUpdatedTimeStamp])

  const onDeposit = async (cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
    setDepositProcessStatus(true)
    trackCustomEvent(TRACK_EVENTS.ADD_CASH_REQUESTED, rootStore.AuthStore, {
      clicked_item_text: 'Add Cash',
      selected_amount: amount,
      deposit_code: appliedDepositCode || ''
    })
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && isJuspayMode) {
      await cb?.(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onNetBankingPress = async (bank) => {
    if (isPayU) updateSelectedNetBankingOption(bank)
    updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    trackCustomEvent(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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
    if (isPayU) updateSelectedWallet(wallet)
    updateSelectedPaymentMethod(PaymentMethods.WALLET)
    trackCustomEvent(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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
    updateSelectedPaymentMethod(PaymentMethods.CARD)
    trackCustomEvent(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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

    rootStore.ToasterStore.showDialog({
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
            const deleted = await deleteCard(ScreenId, paymentOptionId)
            if (deleted) {
              await getPaymentStoreData(ScreenId)
            }
            setDepositProcessStatus(false)
          }
        },
      ]
    })

    // await deleteCard()
  }

  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod(PaymentMethods.UPI)
    trackCustomEvent(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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
    trackCustomEvent(TRACK_EVENTS.PAYMENT_MODE_SELECTED, rootStore.AuthStore,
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
      rootStore.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
      updateAppliedDepositCode('')
    }
  }

  const onPayUWebBackPress = () => {
    clearPaymentState()
    showSnackbar({ id: ScreenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.youAbortedTransaction' })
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
      clearPaymentState(true)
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
          <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
            <View style={styles.AddAmountContainer}>
              <Text style={styles.AddAmountText}>Amount to be added</Text>
              <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
            </View>
            {Device.isAndroid && (isPaytmAppExist || paytmWallet) && (recommendedSection())}
            {cardStore.cardList && cardStore.cardList.length > 0 && cardPaymentMethod('VIEW SAVED CREDIT / DEBIT CARDS')}
            <Text style={styles.SectionTitleText}>UPI</Text>
            {availableApps && availableApps.length > 0 ? (
              <PayOption
                onMorePress={() => { navigation.navigate('CashierAddUpi') }}
                optionList={availableApps && (availableApps.map((app) => ({ ...app, name: app.appName }))).slice(0, 4)}
                onOptionPress={onAvailableAppUpiPress}
                blockedOption={getBlockedOptions(availableApps)}
              />
            ) : (
              <AddNewButton
                onPress={() => { navigation.navigate('CashierAddUpi') }}
                title={isPayU ? 'PAY VIA UPI' : 'ADD A NEW UPI'}
                subTitle={'You need to have a registered UPI ID'}
                iconList={[
                  { name: 'image_gpay', height: 12, width: 31 },
                  { name: 'image_upi', height: 9, width: 32 },
                  { name: 'image_phonepe', height: 10, width: 31 }
                ]}
              />
            )}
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
