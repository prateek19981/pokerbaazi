import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Animated,
  TouchableHighlight, Easing, TextInput, Vibration,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import cardType from 'credit-card-type'
import { useNavigation, StackActions } from '@react-navigation/native'
import CardLockIcon from '../assets/card-lock-icon.svg'
import { styles } from './cashier-add-cash-method.styles'
import { BetterInput, CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { colors, fonts, Icon } from '@theme'
import AddCardIcon from './assets/add-card.svg'
import Wallet from './assets/wallet.svg'
import RadioButtonCheck from './assets/radio-button-check.svg'
import card from '../poker-table-view/blocks/block-open-cards/components/card'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import * as Haptics from 'expo-haptics'
import { CustomImage } from '../../components/custom-image/custom-image'
import { useJuspaySdk } from '../../services/juspay-payment'
import { config } from '@config'
import { VISA, MASTER, MAESTRO, AMEX, RUPAY, DISCOVER, JCB, DINERS } from './assets/cards'

const AXIS = images['image_axis']
const ICICI = images['image_icici']
const KOTAK = images['image_kotak']
const SBI = images['image_sbi']
const YES = images['image_yes']

const UPI = images['image_upi_logo']
const PAYTM = images['image_paytm']
const CASH_FREE = images['image_logo_dark']

const VISA_METHOD = images['image_visa']
const MASTER_METHOD = images['image_mastercard']
const RUPAY_METHOD = images['image_rupay_logo']
const AMEX_METHOD = images['image_amex']
const PAYTM_METHOND = images['image_paytm']
const GPAY_METHOD = images['image_gpay']
const CASH_FREE_METHOD = images['image_logo_dark']
const PAY_U_METHOD = images['image_payu']

// const AddCardTypes = [{ img: VISA }, { img: MASTER }, { img: AMAX }]
const InternetBanking = [
  { img: AXIS, name: 'AXIS', code: 'NB_AXIS' },
  { img: ICICI, name: 'ICICI', code: 'NB_ICICI' },
  { img: KOTAK, name: 'KOTAK', code: 'NB_KOTAK' },
  { img: SBI, name: 'SBI', alternateName: 'State Bank of India', code: 'NB_SBI' },
  { img: YES, name: 'YES', code: 'NB_YESB' },
]
const PayMethod = [
  [VISA_METHOD, MASTER_METHOD, RUPAY_METHOD, AMEX_METHOD],
  [PAYTM_METHOND, GPAY_METHOD, CASH_FREE_METHOD, PAY_U_METHOD],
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

const paymentResponseUrlPath = '/pay/response/pokerbaazi/'
const ScreenId = 'Cashier.AddCashMethod'
const PAYMENT_VIBRATION_PATTERN = [800, 800]

export interface CashierAddCashMethodProps {}

const arrow = <Icon size={24} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const CashierAddCashMethod: React.FunctionComponent<CashierAddCashMethodProps> = observer(() => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    amount,
    depositCash,
    paymentMethods,
    isNewCardAdded,
    getPaymentStoreData,
    isPaymentGatewayLoading,
    updateSelectedPaymentMethod,
    updateNewCardStatus,
    updateSelectedPaymentMethodId,
    paymentUrl,
    paymentParameters,
    isDepositingCash,
    clearPaymentState,
    selectedNetBankingOption,
    updateSelectedNetBankingOption,
    updateSelectedCardCVV,
    isNewUpiAdded,
    selectedPaymentMode,
    selectedWallet,
    updateAppliedDepositCode,
    updateSelectedCardDetail,
    cardIcons,
    setError,
    isHyperSdkInitiating,
    isHyperSdkInitiateFailed,
    juspayCustomerId
  } = rootStore.PaymentStore
  const { cardStore, upiStore, netBankingStore } = paymentMethods
  const { personalInformation } = rootStore.UserStore

  const { initiateHyperSdk } = useJuspaySdk(ScreenId, rootStore.PaymentStore)
  useToaster(ScreenId, rootStore.PaymentStore)

  useEffect(() => { getPaymentStoreData(ScreenId) }, [])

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

  const retryPaymentInitiate = useCallback(() => {
    initiateHyperSdk(juspayCustomerId)
  }, [juspayCustomerId])

  const paymentThroughCard = () => {
    Keyboard.dismiss()
    updateSelectedPaymentMethod(PaymentMethods.CARD)
    depositCash(ScreenId)
  }

  const paymentThroughNetBanking = () => {
    Keyboard.dismiss()
    updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
    depositCash(ScreenId)
  }

  const paymentThroughUpi = () => {
    Keyboard.dismiss()
    updateSelectedPaymentMethod(PaymentMethods.UPI)
    depositCash(ScreenId)
  }

  const paymentThroughWallet = () => {
    Keyboard.dismiss()
    updateSelectedPaymentMethod(PaymentMethods.WALLET)
    depositCash(ScreenId)
  }

  useEffect(() => {
    if (selectedWallet) paymentThroughWallet()
  }, [selectedWallet])

  useEffect(() => {
    if (selectedNetBankingOption.value) paymentThroughNetBanking()
  }, [selectedNetBankingOption.value])

  const onPayPress = (card) => {
    Keyboard.dismiss()
    updateNewCardStatus(false)
    updateSelectedPaymentMethodId(card.paymentOptionId)
    updateSelectedCardCVV(card.cvv)
    updateSelectedCardDetail(card)
    paymentThroughCard()
  }

  const onQuickNetBankingIconPress = (bank) => {
    const { name, code } = bank
    updateSelectedNetBankingOption({ value: code, label: name })
  }

  const onQuickUpiPress = (upiInfo) => {
    updateSelectedPaymentMethodId(upiInfo.paymentOptionId)
    paymentThroughUpi()
  }

  const getPaymentFormData = () => {
    const formBody = []
    for (const key in paymentParameters) {
      const encodedKey = encodeURIComponent(key)
      const encodedValue = encodeURIComponent(paymentParameters[key])
      formBody.push(encodedKey + "=" + encodedValue)
    }
    return formBody.join("&")
  }

  const removeHttp = (url) => {
    if (url.includes('http')) {
      const [http, domain] = url.split('//')
      return domain
    }
    return url
  }

  const onWebViewStateChange = (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if (currentWebViewUrl.includes(config.PAYMENT_RETURN_URL)) {
      const popAction = StackActions.pop(1)
      navigation.dispatch(popAction)
      navigation.navigate('CahierPaymentStatus')
      rootStore.PokerTables.isVibrationSelected && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
      updateAppliedDepositCode('')
    }
  }

  const onPayUWebBackPress = () => {
    clearPaymentState()
    setError(ScreenId, 'accountApi.youAbortedTransaction')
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

  const onWalletPress = () => {
    navigation.navigate('CashierWalletList')
  }

  if (isHyperSdkInitiateFailed) {
    return (
      <View style={styles.Container}>
        <ScreenHeader title={'Add Cash'} />
        <View style={styles.SdkInitateFailedContainer}>
          <Text>Failed to initiate payment. Please retry</Text>
          <TouchableOpacity style={styles.ButtonContainer} onPress={retryPaymentInitiate} activeOpacity={0.6}>
            <Text style={styles.ButtonText}>RETRY</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Add Cash'} />
      {(isPaymentGatewayLoading || isHyperSdkInitiating) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          {isDepositingCash && (
            <View style={styles.AbsoluteCenter}>
              <LoadProgress visible={true}/>
            </View>
          )}
          <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
            <View style={styles.AddAmountContainer}>
              <Text style={styles.AddAmountText}>Amount to be added</Text>
              <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, false, true)}</Text>
            </View>
            <Text style={styles.SectionTitleText}>SAVED CARDS</Text>
            <View style={styles.SaveCardSectionContainer}>
              <AddedCard onPayPress={onPayPress} cards={cardStore.cardList}/>
              <TouchableOpacity
                onPress={() => { navigation.navigate('CashierAddCard') }}
                style={styles.AddNewCardContainer}
              >
                <View style={styles.AddNewCardWrapper}>
                  <View style={styles.AddCradIconConatiner}>
                    <AddCardIcon height={12} width={12} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.AddNewCardTittleText}>ADD NEW CARD</Text>
                    <Text style={styles.AddNewCardDescriptionText}>Save and pay via cards</Text>
                    <View style={styles.AddCardMethodContainer}>
                      {[VISA, MASTER, MAESTRO, AMEX, RUPAY].map((SVG, index) => {
                        return (
                          <View key={index} style={styles.CardSvgContainer}>
                            <SVG style={styles.AddCardType}/>
                          </View>
                        )
                      })}
                    </View>
                  </View>
                </View>
                {arrow}
              </TouchableOpacity>
            </View>
            <Text style={styles.SectionTitleText}>NET BANKING</Text>
            <View style={styles.NetBankingContainer}>
              <View style={styles.BanksWraper}>
                {InternetBanking.map((bank, index) => {
                  return (
                    <TouchableOpacity onPress={() => { onQuickNetBankingIconPress(bank) }} key={`bank-${index}`} style={styles.BankImageConatiner}>
                      <CustomImage source={bank.img} style={styles.BankLogo}/>
                      <Text style={styles.BankNameText}>{bank.name}</Text>
                    </TouchableOpacity>
                  )
                })}
              </View>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('CashierNetBanking')
                }}
                style={styles.MoreBankWrapper}
              >
                <Text style={styles.MoreBankText}>MORE BANKS</Text>
                {arrow}
              </TouchableOpacity>
            </View>
            <Text style={styles.SectionTitleText}>MORE OPTIONS</Text>
            <View style={styles.MoreOptionContainer}>
              {selectedPaymentMode === 'juspay' ? (
                <TouchableOpacity onPress={() => { navigation.navigate('CashierAddUpi') }} style={styles.MoreOptionWraper}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: '2%' }}>
                    <View style={styles.OptionWrapper}><CustomImage style={styles.UpiLogo} source={UPI} /></View>
                    <Text style={styles.MoreOptionText}>Pay via UPI</Text>
                  </View>
                  {arrow}
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => { navigation.navigate('CashierUpiList') }} style={styles.MoreOptionWraper}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: '2%' }}>
                    <View style={styles.OptionWrapper}><CustomImage style={styles.UpiLogo} source={UPI} /></View>
                    <Text style={styles.MoreOptionText}>UPI</Text>
                  </View>
                  {arrow}
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onWalletPress} style={styles.MoreOptionWraper}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: '2%' }}>
                  <View style={styles.OptionWrapper}><Wallet/></View>
                  <Text style={styles.MoreOptionText}>Wallets</Text>
                </View>
                {arrow}
              </TouchableOpacity>
            </View>
            <View style={styles.PayMethod}>
              {PayMethod.map((row, index) => {
                return (
                  <View key={`method-${index}`} style={styles.MethodRowWrapper}>
                    {row.map((img, index) => {
                      return (
                        <View key={`method-img-${index}`} style={styles.MethodImageWrapper}>
                          <CustomImage style={styles.CardLogo} source={img} resizeMode={'contain'}/>
                        </View>
                      ) })}
                  </View>
                )
              })}
            </View>
          </ScrollView>
        </>
      )}
    </View>
  )
})

const AddedCard = ({ cards, onPayPress }) => {
  const [selectedCard, setSelectedCard] = useState('')
  const toggleRadio = (cardNumber) => {
    setSelectedCard(selectedCard === cardNumber ? '' : cardNumber)
  }
  return (
    <>
      {(cards || []).map((card, index) => {
        const { type: typeOfCard } = cardType((card.cardNo || '').substr(0, 4))[0] || {}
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
  const { showInvalidCvvSnackbar } = rootStore.PaymentStore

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
      showInvalidCvvSnackbar(ScreenId)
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
