import { useCallback, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeEventEmitter, NativeModules, Platform, BackHandler } from 'react-native'
import cardType from 'credit-card-type'
import HyperSdkReact from 'hyper-sdk-react'
import { capitalize } from 'lodash'
import { config } from '@config'
import { Device } from '@utils'
import { Sentry } from '../sentry'

export const useJuspaySdk = (screenId, store) => {
  const {
    juspayCustomerId,
    juspayOrderInfo,
    selectedCardCvv,
    selectedPaymentMethodId,
    selectedPaymentMethod,
    isNewCardAdded,
    newCard,
    selectedNetBankingOption,
    newUPI,
    selectedWallet,
    selectedCardDetail,
    updateTransactionId,
    clearPaymentState,
    setError,
    updateDepositingLoader,
    updateHyperSdkInitiatingLoader,
    saveCard
  } = store

  const hyperEventListner = useRef(null)
  const isInitiatedHyperSdk = useRef(false)
  const navigation = useNavigation()
  const { service, apiKey, merchantId } = config.JUSPAY_CONFIG
  const clientId = `${merchantId}_${Platform.OS}`

  const uuidv4 = useCallback(() => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }, [])

  const generateInitiatePayload = useCallback((customerId: string) => {
    return {
      requestId: uuidv4(),
      service,
      betaAssets: false,
      payload: {
        action: 'initiate',
        merchantId,
        clientId,
        customerId,
        environment: Device.isProd ? 'production' : 'sandbox',
        merchantLoader: true
      }
    }
  }, [])

  const getCardType = useCallback((cardNo = '') => {
    const { type } = cardType((cardNo || '').substr(0, 4))[0] || {}
    return type ? type.toUpperCase() : ''
  }, [])

  const getPaymentPayLoad = useCallback(() => {
    const payload = {
      "orderId": juspayOrderInfo.orderId,
      "clientAuthToken": juspayOrderInfo.clientAuthToken,
      "endUrls": [config.PAYMENT_RETURN_URL]
    }

    switch (selectedPaymentMethod) {
      case 'card': {
        const [expiryMonth, expiryYear] = newCard.expiryDate.split('/')
        payload["action"] = "cardTxn"
        payload["cardSecurityCode"] = selectedCardCvv
        if (isNewCardAdded) {
          payload["paymentMethod"] = getCardType(newCard.cardNo)
          payload["cardNumber"] = newCard.cardNo
          payload["cardExpMonth"] = expiryMonth
          payload["cardExpYear"] = expiryYear
          payload["saveToLocker"] = saveCard
        } else {
          payload["paymentMethod"] = getCardType(selectedCardDetail.cardNo)
          payload["cardToken"] = selectedPaymentMethodId
        }
        break
      }
      case 'netbanking': {
        payload["action"] = "nbTxn"
        payload["paymentMethod"] = selectedNetBankingOption.value
        break
      }
      case 'upi': {
        payload["action"] = "upiTxn"
        payload["custVpa"] = newUPI
        payload["upiSdkPresent"] = false
        payload["displayNote"] = "UPI Collect"
        break
      }
      case 'wallet': {
        payload["action"] = "walletTxn"
        payload["paymentMethod"] = selectedWallet
        break
      }
    }
    return JSON.stringify({ "requestId": uuidv4(), "service": service, payload })
  }, [juspayOrderInfo, saveCard, selectedWallet, newUPI, selectedNetBankingOption.value, selectedCardDetail.cardNo, newCard.cardNo, newCard.expiryDate, selectedCardCvv, selectedPaymentMethod])

  const juspaySdkLitner = useCallback((resp) => {
    const { errorCode, payload, error, errorMessage } = JSON.parse(resp).payload
    const { orderId, action, status } = payload || {}
    switch (JSON.parse(resp).event) {
      case 'show_loader': {
        updateDepositingLoader(true)
        break
      }
      case 'hide_loader': {
        updateDepositingLoader(false)
        break
      }
      case 'initiate_result': {
        if (status === 'success' && action === 'initiate') {
          isInitiatedHyperSdk.current = true
          updateHyperSdkInitiatingLoader(false, false)
        } else {
          updateHyperSdkInitiatingLoader(false, true)
        }
        break
      }
    }
    if (errorCode && error) {
      clearPaymentState()
      let juspayError = ''
      if (errorMessage === 'USER_ABORTED') {
        juspayError = 'You have aborted the transaction'
      } else if (errorMessage.includes('Transaction failed due to incorrectly calculated')) {
        juspayError = 'Transaction failed due to incorrect Hash'
      } else if (errorMessage.includes('Zatransaction collect request rejected.')) {
        juspayError = 'Transaction collect request rejected'
      } else {
        juspayError = capitalize(errorMessage.split("_").join(" "))
      }
      setError(screenId, 'accountApi.juspayError', { juspayError })
    } else if (orderId && action) {
      navigation.navigate('CahierPaymentStatus')
      updateTransactionId(orderId)
      clearPaymentState(true)
    }
  }, [])

  const initiateHyperSdk = useCallback((juspayCustomerId) => {
    if (juspayCustomerId) {
      updateHyperSdkInitiatingLoader(true)
      HyperSdkReact.initiate(JSON.stringify(generateInitiatePayload(juspayCustomerId)))
    }
  }, [])

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.HyperSdkReact)
    hyperEventListner.current = eventEmitter.addListener('HyperEvent', juspaySdkLitner)
    BackHandler.addEventListener('hardwareBackPress', () => {
      return !HyperSdkReact.isNull() && HyperSdkReact.onBackPressed()
    })
    HyperSdkReact.preFetch(JSON.stringify({ service, betaAssets: false, payload: { clientId } }))
    HyperSdkReact.createHyperServices()
    return () => {
      HyperSdkReact.terminate()
      if (hyperEventListner.current) {
        hyperEventListner.current.remove()
      }
      isInitiatedHyperSdk.current = false
      BackHandler.removeEventListener('hardwareBackPress', () => null)
    }
  }, [])

  useEffect(() => {
    initiateHyperSdk(juspayCustomerId)
  }, [juspayCustomerId])

  useEffect(() => {
    if (juspayOrderInfo.clientTokenExpiry > +new Date() && isInitiatedHyperSdk.current) {
      HyperSdkReact.process(getPaymentPayLoad())
    }
  }, [juspayOrderInfo.clientTokenExpiry])

  return { initiateHyperSdk }
}
