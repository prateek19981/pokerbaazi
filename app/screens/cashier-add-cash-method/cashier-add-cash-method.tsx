import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Keyboard, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, CustomImage } from '@components'
import { Device, AppHaptics, convertNumberToCommasKLC, CreditCard, images } from '@utils'
import { colors, Icon } from '@theme'
import { SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { Juspay } from '@services'

import { AMEX, DINERS, DISCOVER, JCB, MAESTRO, MASTER, RUPAY, VISA } from './assets/cards'
import AddCardIcon from './assets/add-card.svg'
import RadioButtonCheck from './assets/radio-button-check.svg'
import { payLogoImageName } from './constants'

import { styles } from './cashier-add-cash-method.styles'

const InternetBanking = [
  { img: images['image_axis'], name: 'AXIS', code: 'NB_AXIS' },
  { img: images['image_icici'], name: 'ICICI', code: 'NB_ICICI' },
  { img: images['image_kotak'], name: 'KOTAK', code: 'NB_KOTAK' },
  { img: images['image_sbi'], name: 'SBI', alternateName: 'State Bank of India', code: 'NB_SBI' },
  // { img: images['image_yes'], name: 'YES', code: 'NB_YESB' },
]

enum PaymentMethods {
  CARD = 'card',
  UPI = 'upi',
  NETBANKING = 'netbanking',
  WALLET = 'wallet',
  NONE = 'none',
}

enum PaymentModes {
  PAYU = 'payu_seamless',
  CASHFREE = 'cashfree',
  PAYTM = 'paytm',
  JUSPAY = 'juspay',
  NONE = 'none',
}

const cardTypeImage = (type) => {
  switch (type) {
    case 'visa': return VISA
    case 'mastercard': return MASTER
    case 'american-express': return AMEX
    case 'discover': return DISCOVER
    case 'jcb': return JCB
    case 'maestro': return AMEX
    case 'rupay': return RUPAY
    case 'diners': return DINERS
    default: return MAESTRO
  }
}

const ScreenId = 'Cashier.AddCashMethod'

export interface CashierAddCashMethodProps {}

const arrow = <Icon size={24} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const juspay = Juspay.getInstance()

  const [isLoading, setLoader] = useState(false)
  const [isJupayIntiateFailed, setJupayIntiateFailedStatus] = useState(false)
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
    updateSelectedWallet
  } = rootStore.PaymentStore
  const { showSnackbar } = rootStore.ToasterStore

  const { cardStore, netBankingStore, walletStore } = paymentMethods
  const isPayU = selectedPaymentMode === PaymentModes.PAYU
  const isJsupayMode = selectedPaymentMode === PaymentModes.JUSPAY
  const paytmWallet = ((walletStore.walletsList || []).filter(({ name }) => (name || '').toLowerCase().includes('paytm')) || [])[0]
  const isPaytmAppExist = ((availableApps || []).filter(({ appName }) => (appName || '').toLowerCase().includes('paytm')) || [])[0]

  const initiateHyperSdk = async (withLoader = false) => {
    if (withLoader) setLoader(true)
    const { status = '' } = await juspay.initiateHyperSdk(juspayCustomerId)
    setJupayIntiateFailedStatus(status !== 'success')
    if (withLoader) setLoader(false)
    return true
  }

  const juspayErrorListner = useCallback(({ juspayError, isAborted }) => {
    clearPaymentState(false, isAborted)
    showSnackbar({
      id: ScreenId,
      status: SNACKBAR_STATUS.ERROR,
      error: 'accountApi.juspayError',
      dynamicValues: { juspayError }
    })
  }, [])

  const juspaySuccessListner = useCallback((payload) => {
    clearPaymentState(true)
    updateTransactionId(payload.orderId)
    navigation.navigate('CashierPaymentStatus')
  }, [])

  useEffect(() => {
    (async () => {
      setLoader(true)
      juspay.init(juspayErrorListner, juspaySuccessListner)
      const paymentMode = await getPaymentStoreData(ScreenId)
      if (PaymentModes.JUSPAY === paymentMode) {
        await initiateHyperSdk()
        const { availableApps = [] } = await juspay.getAvailableApps()
        updateAvailableApps(availableApps)
      }
      setLoader(false)
    })()
    return juspay.terminate
  }, [])

  useEffect(() => {
    netBankingStore.bankList.map((bank) => {
      const { label, value } = bank
      InternetBanking.map((quicKBank, index) => {
        const isAlternametName = quicKBank.alternateName && ((label || '').toUpperCase()).includes(quicKBank.alternateName.toUpperCase())
        if (((label || '').toUpperCase()).includes(quicKBank.name.toUpperCase()) || isAlternametName) {
          InternetBanking[index].code = value
        }
      })
    })
  }, [netBankingStore.lastUpdatedTimeStamp])

  const onDeposit = async (cb: (clientAuthToken, orderId) => {}) => {
    Keyboard.dismiss()
    setDepositProcessStatus(true)
    const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = await depositCash(ScreenId)
    if (clientTokenExpiry > +new Date() && orderId && isJsupayMode) {
      cb && await cb(clientAuthToken, orderId)
    }
    setDepositProcessStatus(false)
  }

  const onNetBankingPress = async (bank) => {
    if (isPayU) updateSelectedNetBankingOption(bank)
    updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.netBanking(orderId, clientAuthToken, bank.code)
    })
  }

  const onWalletPress = async (wallet) => {
    if (isPayU) updateSelectedWallet(wallet)
    updateSelectedPaymentMethod(PaymentMethods.WALLET)
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.wallet(orderId, clientAuthToken, wallet.code)
    })
  }

  const onSavedCardPay = async (card) => {
    updateSelectedPaymentMethod(PaymentMethods.CARD)
    await onDeposit(async (clientAuthToken, orderId) => {
      return await juspay.savedCard(orderId, clientAuthToken, card.cvv, card.paymentOptionId, card.cardNo)
    })
  }

  const onAvailableAppUpiPress = async (app) => {
    updateSelectedPaymentMethod(PaymentMethods.UPI)
    await onDeposit(async (clientAuthToken, orderId) => {
      return juspay.upiIntent(orderId, clientAuthToken, app.packageName)
    })
  }

  const onPaytmAllInOne = async () => {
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

  if (isJupayIntiateFailed) {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Add Cash'} />
        <View style={styles.SdkInitateFailedContainer}>
          <Text>Failed to initiate payment. Please retry</Text>
          <TouchableOpacity style={styles.ButtonContainer} onPress={() => initiateHyperSdk(true)} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
            <Text style={styles.ButtonText}>RETRY</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  const cardPaymentMethod = (title = '') => {
    return (
      <>
        <Text style={styles.SectionTitleText}>{title}</Text>
        <View style={styles.SaveCardSectionContainer}>
          <AddedCard onPayPress={onSavedCardPay} cards={cardStore.cardList}/>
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
            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: '2%' }}>
              <CustomImage source={images['image_paytm']} style={styles.PaytmLogo}/>
            </View>
            <TouchableOpacity style={styles.QuickPayButton} onPress={onPaytmAllInOne}>
              <Text style={styles.QuickPayButtonText}>Pay</Text>
            </TouchableOpacity>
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

const PayOption = (props) => {
  const { onMorePress = () => {}, optionList = null, onOptionPress = () => {}, type = '' } = props
  const options = [0, 1, 2, 3].map((index) => {
    const option = optionList[index]
    if (!option) return (<View key={`option-${index}`} style={styles.BankImageConatiner}/>)
    const imgSource = payLogoImageName(option.name, type)
    return (
      <TouchableOpacity onPress={() => { onOptionPress(option) }} key={`option-${index}`} style={styles.BankImageConatiner}>
        <CustomImage source={images[imgSource]} style={styles.BankLogo} />
        <Text numberOfLines={1} style={styles.BankNameText}>{option.name}</Text>
      </TouchableOpacity>
    )
  })
  return (
    <View style={styles.NetBankingContainer}>
      <View style={styles.BanksWraper}>{options}</View>
      <TouchableOpacity onPress={onMorePress} style={styles.MoreBankWrapper}>
        <Text style={styles.MoreBankText}>MORE</Text>
        {arrow}
      </TouchableOpacity>
    </View>
  )
}

const AddNewButton = (props) => {
  const { onPress = () => {}, title = '', subTitle = '', iconList = [] } = props
  return (
    <TouchableOpacity onPress={onPress} style={styles.AddNewCardContainer}>
      <View style={styles.AddNewCardWrapper}>
        <View style={styles.AddCradIconConatiner}>
          <AddCardIcon height={12} width={12} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.AddNewCardTittleText}>{title}</Text>
          <Text style={styles.AddNewCardDescriptionText}>{subTitle}</Text>
          <View style={styles.AddCardMethodContainer}>
            {iconList.map((icon, index) => {
              return (
                <View key={index} style={styles.CardSvgContainer}>
                  <CustomImage source={images[icon.name]} style={[styles.AddCardType, { ...icon }]} />
                </View>
              )
            })}
          </View>
        </View>
      </View>
      {arrow}
    </TouchableOpacity>
  )
}

const AddedCard = ({ cards, onPayPress }) => {
  const [selectedCard, setSelectedCard] = useState('')
  const toggleRadio = (cardNumber) => {
    setSelectedCard(selectedCard === cardNumber ? '' : cardNumber)
  }
  return (
    <>
      {(cards || []).map((card, index) => {
        const { type: typeOfCard } = CreditCard.getCardType(card.cardNo)
        const SVG = cardTypeImage(typeOfCard)
        return (
          <TouchableOpacity
            onPress={() => { toggleRadio(card.cardNo) }}
            key={`card-${index}`}
            style={styles.AddedCardContainer}
          >
            <View style={styles.AddedCardInfoContainer}>
              <View style={styles.CardNumberCntainer}>
                <View style={styles.CardImageContainer}><SVG style={styles.MasterCardImage}/></View>
                <Text style={styles.CardNumberText}>{card.cardNo}</Text>
              </View>
              <View
                style={[
                  styles.RadioButton,
                  {
                    backgroundColor: colors.palette[card.cardNo === selectedCard ? 'green22' : 'white'],
                    borderColor: colors.palette[card.cardNo === selectedCard ? 'green22' : 'greyBB'],
                  }
                ]}
              >
                {card.cardNo === selectedCard ? <RadioButtonCheck/> : <View/>}

              </View>
            </View>
            <AnimatedCVVInputBox
              onPayPress={(cvv) => { onPayPress({ ...card, cvv }) }}
              shouldShow={card.cardNo === selectedCard}
            />
          </TouchableOpacity>
        )
      })}
    </>
  )
}

const AnimatedCVVInputBox = ({ shouldShow, onPayPress }) => {
  const animatedValue = useRef(new Animated.Value(0)).current
  const [cvv, setCvv] = useState('')
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: shouldShow ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [shouldShow])

  const onPay = () => {
    if (/^[0-9]{3,4}$/.test(cvv)) {
      onPayPress(cvv)
    } else {
      showSnackbar({ id: ScreenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
    }
  }

  return (
    <Animated.View style={[
      styles.AddedCardCVVContainer,
      { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 50] }) },
      { opacity: animatedValue },
    ]}>
      {shouldShow && (
        <>
          <View style={styles.CVVTextContainer}>
            <TextInput underlineColorAndroid={colors.palette.transparent} secureTextEntry={true} maxLength={4} keyboardType={'number-pad'} value={cvv} placeholder={'CVV'} style={styles.CVVText} onChangeText={setCvv}/>
          </View>
          <TouchableOpacity onPress={onPay} style={styles.PayButton}>
            <Text style={styles.PayButtonText}>PAY</Text>
          </TouchableOpacity>
        </>
      )}
    </Animated.View>
  )
}
