import { useCallback, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeEventEmitter, NativeModules, Platform, BackHandler } from 'react-native'
import HyperSdkReact from 'hyper-sdk-react'
import { capitalize } from 'lodash'
import { config } from '@config'
import { CreditCard, Device } from '@utils'
import { Sentry } from '../sentry'

export const useJuspaySdk = (screenId, store) => {
  const {
    juspayCustomerId,
    juspayOrderInfo,
    selectedNetBankingOption,
    newUPI,
    selectedWallet,
    selectedCardDetail,
    updateTransactionId,
    clearPaymentState,
    setError,
    updateDepositingLoader,
    updateHyperSdkInitiatingLoader,
    saveCard,
    updateAvailableApps,
    availableApps,
  } = store

  const hyperEventListner = useRef(null)
  const isInitiatedHyperSdk = useRef(false)
  const getAvailableAppRequestId = useRef('')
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

  const processPayment = useCallback(() => {
    const payload = {
      "orderId": juspayOrderInfo.orderId,
      "clientAuthToken": juspayOrderInfo.clientAuthToken,
      "endUrls": [config.PAYMENT_RETURN_URL]
    }

    switch (store.selectedPaymentMethod) {
      case 'card': {
        const [expiryMonth, expiryYear] = store.newCard.expiryDate.split('/')
        payload["action"] = "cardTxn"
        payload["cardSecurityCode"] = store.selectedCardCvv
        if (store.isNewCardAdded) {
          payload["paymentMethod"] = CreditCard.getCardType(store.newCard.cardNo)
          payload["cardNumber"] = store.newCard.cardNo
          payload["cardExpMonth"] = expiryMonth
          payload["cardExpYear"] = expiryYear
          payload["saveToLocker"] = store.saveCard
        } else {
          payload["paymentMethod"] = CreditCard.getCardType(store.selectedCardDetail.cardNo)
          payload["cardToken"] = store.selectedPaymentMethodId
        }
        break
      }
      case 'netbanking': {
        payload["action"] = "nbTxn"
        payload["paymentMethod"] = store.selectedNetBankingOption.value
        break
      }
      case 'upi': {
        if (store.selectedApp.packageName) {
          payload["upiSdkPresent"] = true
          payload["displayNote"] = "UPI Intent"
          payload["payWithApp"] = store.selectedApp.packageName
        } else {
          payload["upiSdkPresent"] = false
          payload["displayNote"] = "UPI Collect"
          payload["custVpa"] = store.newUPI
        }
        payload["action"] = "upiTxn"
        break
      }
      case 'wallet': {
        payload["action"] = "walletTxn"
        payload["paymentMethod"] = store.selectedWallet
        break
      }
    }
    if (juspayOrderInfo.clientTokenExpiry > +new Date() && isInitiatedHyperSdk.current) {
      HyperSdkReact.process(JSON.stringify({ "requestId": uuidv4(), "service": service, payload }))
    }
  }, [store])

  const isAppReady = useCallback((sdkPresent = '') => {
    const payload = {
      "requestId": uuidv4(),
      "service": service,
      "payload": {
        "action": "isDeviceReady",
        sdkPresent
      }
    }
    HyperSdkReact.process(JSON.stringify(payload))
  }, [])

  const getAvailableApps = useCallback(() => {
    getAvailableAppRequestId.current = uuidv4()
    const payload = {
      "requestId": getAvailableAppRequestId.current,
      "service": service,
      "payload": {
        "action": "upiTxn",
        "orderId": "121105718572130043",
        "getAvailableApps": true,
        "showLoader": true
      }
    }
    HyperSdkReact.process(JSON.stringify(payload))
  }, [juspayOrderInfo])

  const paytmAllInOne = useCallback(() => {
    const isPaytmAppExist = availableApps && (availableApps.findIndex(app => (app?.appName || '').toLowerCase() === 'paytm')) > -1
    const payload = {
      "action": "walletTxn",
      "paymentMethod": "PAYTM",
      "endUrls": [config.PAYMENT_RETURN_URL],
      "orderId": store.juspayOrderInfo.orderId,
      "clientAuthToken": store.juspayOrderInfo.clientAuthToken,
    }
    if (isPaytmAppExist) {
      payload["sdkPresent"] = "ANDROID_PAYTM"
      isAppReady("ANDROID_PAYTM")
    }
    setTimeout(() => {
      HyperSdkReact.process(JSON.stringify({ "requestId": uuidv4(), "service": service, payload }))
    }, 10000)
  }, [juspayOrderInfo, availableApps, store])

  const juspaySdkLitner = useCallback((resp) => {
    const { errorCode, payload, error, errorMessage, requestId } = JSON.parse(resp).payload
    const { orderId, action, status, availableApps } = payload || {}
    if (requestId === getAvailableAppRequestId.current) {
      updateAvailableApps(availableApps)
    }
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
      if (errorMessage && errorMessage.toLowerCase() === 'reason not available') {
        juspayError = 'We couldn\'t complete your request. Please try again in some time'
      } else if (errorMessage === 'USER_ABORTED' || errorMessage.toLowerCase() === 'unexpected result (goback)') {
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

  return { initiateHyperSdk, paytmAllInOne, getAvailableApps, processPayment }
}
