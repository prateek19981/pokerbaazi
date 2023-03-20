import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { DialogStatus, PaymentMethods, PaymentModes, SNACKBAR_STATUS, TransactionSuccessRate } from '@constants'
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
  return ((list || []).filter((option) => [TransactionSuccessRate.DOWN].includes(option.transactionSuccessRate)) || []).map(
    (option) => option.name,
  )
}

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const [isLoading, setLoading] = useState(false)
  const [isPaymentInitiateFailed, setPaymentInitiateFailedStatus] = useState(false)
  const [isDeletingCard, setIsDeletingCard] = useState(false)
  const { amount, paymentUrl, paymentParameters, selectedPaymentMode, customerId, availableApps, appliedDepositCode, walletsList, cardList, bankList, lastBankUpdatedTimeStamp } = store.PaymentStore
  const { recommendedPaymentModes } = store.AppStaticConfigStore.cashierConfig || {}
  const { depositInProcess, onDeposit } = useDeposit()

  const internetBanking = useMemo(() => recommendedPaymentModes?.netBanking.map(option => ({ ...option, img: images[option.imageId] })), [recommendedPaymentModes?.netBanking]) || []

  const isPayU = selectedPaymentMode === PaymentModes.PAYU
  const paytmWallet = ((walletsList || []).filter(({ name }) => (name || '').toLowerCase().includes('paytm')) || [])[0]
  const isPaytmAppExist = ((availableApps || []).filter(({ appName }) => (appName || '').toLowerCase().includes('paytm')) || [])[0]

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
    navigation.navigate('CashierPaymentStatus')
  }, [])

  const successListener = useCallback((response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    store.PaymentStore.updateTransactionId(response.orderId)
    navigation.navigate('CashierPaymentStatus')
  }, [])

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

  useEffect(() => {
    bankList.forEach((bank) => {
      const { label, value, transactionSuccessRate } = bank
      internetBanking.forEach((quickBank) => {
        if (((label || '').toUpperCase()).includes(quickBank.name.toUpperCase())) {
          quickBank.code = value
          quickBank.transactionSuccessRate = transactionSuccessRate
        }
        return true
      })
      return true
    })
  }, [lastBankUpdatedTimeStamp])

  const onNetBankingPress = async (bank) => {
    if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(bank)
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
            setIsDeletingCard(true)
            const deleted = await store.PaymentStore.deleteCard(paymentOptionId)
            if (deleted) {
              await store.PaymentStore.getPaymentStoreData()
            }
            setIsDeletingCard(false)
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
      return await PaymentService.payWithWallet(orderId, clientAuthToken, paytmWallet?.code)
    })
  }

  const getPaymentFormData = () => {
    const formBody = []
    for (const key in paymentParameters) {
      if (paymentParameters[key]) {
        const encodedKey = encodeURIComponent(key)
        const encodedValue = encodeURIComponent(paymentParameters[key])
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
      paymentMethodOptions['headers'] = { 'Content-Type': 'application/x-www-form-urlencoded' }
      paymentMethodOptions['body'] = formData
      paymentMethodOptions['onBackButtonPress'] = onPayUWebBackPress
    }
    return paymentMethodOptions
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

  if (isPaymentInitiateFailed) {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Add Cash'} />
        <View style={styles.SdkInitiateFailedContainer}>
          <CustomText>Failed to initiate payment. Please retry</CustomText>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={() => initiatePaymentSDK(true)}>
            <CustomText style={styles.ButtonText}>RETRY</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    )
  }

  const CardPaymentMethod = ({ title = '' }) => {
    return (
      <>
        <View style={styles.SaveCardSectionContainer}>
          <AddedCardList onPayPress={onSavedCardPay} cards={cardList} onDeleteCard={onDeleteCard} />
          <AddNewButton
            onPress={() => {
              navigation.navigate('CashierAddCard')
            }}
            title={isPayU ? 'PAY VIA CARD' : 'Add Credit & Debit Cards'}
            subTitle={isPayU ? 'Pay via credit / debit card' : 'Save and Pay Via Cards'}
          />
        </View>
      </>
    )
  }

  const RecommendedSection = () => {
    return (
      <CustomTouchableOpacity style={styles.RecommendedItemContainer} onPress={onPaytmAllInOne}>
        <View style={styles.RecommendedIconContainer}>
          <CustomImage height={10} width={32} source={images['image_paytm']} />
        </View>
        <CustomText style={[styles.CommonText, styles.Flex]}>Paytm Wallet</CustomText>
        <CustomText style={styles.MoneyText}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
      </CustomTouchableOpacity>
    )
  }
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Payment Method'} />
      {isLoading ? <Loader /> : <>{depositInProcess ? <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} /> : null}</>}
      <View style={styles.headerContainer}>
        <CustomText style={styles.HeaderText}>Amount to be added</CustomText>
        <CustomText style={styles.HeaderText}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
      </View>

      <ScrollView style={styles.InnerContainer}>
        {isPaytmAppExist || paytmWallet ? (
          <>
            <CustomText style={styles.CommonTitle}>Recommended</CustomText>
            <View style={styles.RecommendedContainer}>
              <RecommendedSection />
              {/* <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.Border}>
                - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
                - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
                - - - -
              </CustomText> */}
              {/* <View style={{ height: 5, width: '100%', borderBottomWidth: 5, borderBottomColor: 'grey', borderStyle: 'dashed', borderRadius: 1, }} /> */}
              {/* <RecommendedSection /> */}
            </View>
          </>
        ) : null}

        {availableApps?.length ? (
          <>
            <CustomText style={styles.CommonTitle}>UPI</CustomText>
            <View style={styles.NetBankingContainer}>
              <PayOption
                onMorePress={() => {
                  navigation.navigate('CashierAddUpi')
                }}
                optionList={availableApps && availableApps.map((app) => ({ ...app, name: app.appName })).slice(0, 4)}
                onOptionPress={onAvailableAppUpiPress}
                type={'upi'}
                blockedOption={getBlockedOptions(availableApps)}
              />
            </View>
          </>
        ) : null}
        {/* <CustomText style={styles.CommonTitle}>{`Cards & Debit Cards`}</CustomText>

        {cardList?.length ? <CardPaymentMethod /> : null}

        {InternetBanking?.length ? (
          <>
            <CustomText style={styles.CommonTitle}>Net Banking</CustomText>
            <View style={styles.NetBankingContainer}>
              <PayOption
                onMorePress={() => {
                  navigation.navigate('CashierNetBanking')
                }}
                optionList={InternetBanking}
                onOptionPress={onNetBankingPress}
                type={'netbanking'}
                blockedOption={getBlockedOptions(InternetBanking)}
              />
            </View>
          </>
        ) : null} */}

            {!cardList?.length ? <CardPaymentMethod title={'CREDIT / DEBIT CARDS'}/> : null}

            {
              internetBanking?.length ? (
              <>
                <CustomText style={styles.SectionTitleText}>NET BANKING</CustomText>
                <PayOption
                  onMorePress={() => { navigation.navigate('CashierNetBanking') }}
                  optionList={internetBanking}
                  onOptionPress={onNetBankingPress}
                  blockedOption={getBlockedOptions(internetBanking)}
                />
              </>
              ) : null
            }

            {walletsList?.length ? (
                      <>
                        <CustomText style={styles.CommonTitle}>Wallets</CustomText>
                        <View style={styles.NetBankingContainer}>
                          <PayOption
                            onMorePress={() => {
                              navigation.navigate('CashierWalletList')
                            }}
                            optionList={(walletsList || []).slice(0, 4)}
                            onOptionPress={onWalletPress}
                            type={'wallet'}
                            blockedOption={getBlockedOptions((walletsList || []).slice(0, 4))}
                          />
                        </View>
                      </>
            ) : null}
            <View style={styles.BottomSpace}/>
          </ScrollView>
    </View>
  )
})
