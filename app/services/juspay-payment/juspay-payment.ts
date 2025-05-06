import { NativeEventEmitter, NativeModules, Platform, BackHandler } from 'react-native'
import HyperSdkReact from 'hyper-sdk-react'
import { capitalize } from 'lodash'

import { config } from '@config'
import { getCardType, Device } from '@utils'

const HyperSdkEventEmitter = new NativeEventEmitter(NativeModules.HyperSdkReact)

const onBackPress = () => !HyperSdkReact.isNull() && HyperSdkReact.onBackPressed()

const uuidv4 = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
  const r = (Math.random() * 16) | 0
  const v = c === 'x' ? r : (r & 0x3) | 0x8
  return v.toString(16)
})

const JuspayCore = {

  isInitialised: false,
  config: { service: '', clientId: '', merchantId: '' },
  hyperSdkEventListener: null,
  requests: [],
  errorListener: null,
  successListener: null,
  backPressListener: null,

  init: (errorListener?: FunctionType, successListener?: FunctionType) => {
    if (!JuspayCore.isInitialised) {
      HyperSdkReact.createHyperServices()

      JuspayCore.config = { ...config.JUSPAY_CONFIG, clientId: `${config.JUSPAY_CONFIG.merchantId}_${Platform.OS}` }
      JuspayCore.hyperSdkEventListener = HyperSdkEventEmitter.addListener('HyperEvent', JuspayCore.eventListener)
      JuspayCore.backPressListener = BackHandler.addEventListener('hardwareBackPress', onBackPress)
      HyperSdkReact.preFetch(JSON.stringify({
        service: JuspayCore.config.service,
        betaAssets: false,
        payload: { clientId: JuspayCore.config.clientId }
      }))
      JuspayCore.isInitialised = true
      if (errorListener) JuspayCore.errorListener = errorListener
      if (successListener) JuspayCore.successListener = successListener
    }
  },

  eventListener: (resp) => {
    const { requestId, payload, errorCode, error, errorMessage } = JSON.parse(resp).payload
    const { orderId, action } = payload || {}
    if (requestId && JuspayCore.requests[requestId]) {
      JuspayCore.requests[requestId].resolve(payload)
      delete JuspayCore.requests[requestId]
    }
    if (errorCode && error) {
      let isAborted = false
      let juspayError: string
      if (errorMessage && errorMessage.toLowerCase() === 'reason not available') {
        juspayError = 'We couldn\'t complete your request. Please try again in some time'
      } else if (errorMessage === 'USER_ABORTED' || errorMessage.toLowerCase() === 'unexpected result (goback)') {
        isAborted = true
        juspayError = 'You have aborted the transaction'
      } else if (errorMessage.includes('Transaction failed due to incorrectly calculated')) {
        juspayError = 'Transaction failed due to incorrect Hash'
      } else if (errorMessage.includes('Zatransaction collect request rejected.')) {
        juspayError = 'Transaction collect request rejected'
      } else {
        juspayError = capitalize(errorMessage.split('_').join(' '))
      }
      JuspayCore.errorListener({ isAborted, customError: juspayError, errorCode, error, errorMessage, payload })
    } else if (orderId && action) {
      JuspayCore.successListener(payload)
    }
  },

  addListeners: (errorListener: FunctionType, successListener: FunctionType) => {
    JuspayCore.errorListener = errorListener
    JuspayCore.successListener = successListener
  },

  /**
     *
     *
     * To initiate the hyper sdk engine
     * @memberof Juspay
     */
  initiateHyperSdk: (customerId: string) => {
    JuspayCore.init()
    const requestId = uuidv4()
    const payload = {
      requestId,
      service: JuspayCore.config.service,
      betaAssets: false,
      payload: {
        action: 'initiate',
        merchantId: JuspayCore.config.merchantId,
        clientId: JuspayCore.config.clientId,
        customerId,
        environment: Device.isProd ? 'prod' : 'sandbox',
        merchantLoader: true
      }
    }
    HyperSdkReact.initiate(JSON.stringify(payload))
    return new Promise<any>((resolve, reject) => { JuspayCore.requests[requestId] = { resolve, reject } }) },

  process: (payload) => {
    try {
      JuspayCore.init()
      const requestId = uuidv4()
      if (!HyperSdkReact.isNull()) {
        HyperSdkReact.process(JSON.stringify({ requestId, service: JuspayCore.config.service, payload }))
        return new Promise<any>((resolve, reject) => { JuspayCore.requests[requestId] = { resolve, reject } })
      }
    } catch (error) {
      console.log(error)
    }
    return null

  },

  terminate: () => {
    HyperSdkReact.terminate()
    JuspayCore.hyperSdkEventListener?.remove()
    JuspayCore.backPressListener?.remove()
    JuspayCore.isInitialised = false
  }

}

const JuspayApps = {

  getAvailableApps: () => {
    JuspayCore.init()
    const payload = {
      action: 'upiTxn',
      orderId: '121105718572130043',
      getAvailableApps: true,
      showLoader: false
    }
    return JuspayCore.process(payload)
  },

  upiCollect: (orderId: string, clientAuthToken: string, custVpa: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      custVpa,
      upiSdkPresent: false,
      displayNote: 'UPI Collect',
      action: 'upiTxn',
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return JuspayCore.process(payload)
  },

  upiIntent: (orderId: string, clientAuthToken: string, packageName: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      upiSdkPresent: true,
      displayNote: 'UPI Intent',
      action: 'upiTxn',
      payWithApp: packageName,
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return JuspayCore.process(payload)
  },

  wallet: (orderId: string, clientAuthToken: string, paymentMethod: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      paymentMethod,
      action: 'walletTxn',
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return JuspayCore.process(payload)
  },

  isAppReady: (sdkPresent = 'ANDROID_PAYTM') => {
    const payload = { action: 'isDeviceReady', sdkPresent }
    return JuspayCore.process(payload)
  },

  paytmAllInOne: (orderId: string, clientAuthToken: string, isPaytmAppExist: boolean) => {
    const payload: any = {
      orderId,
      clientAuthToken,
      action: 'walletTxn',
      paymentMethod: 'PAYTM',
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    if (isPaytmAppExist) {
      payload.sdkPresent = 'ANDROID_PAYTM'
    }
    return JuspayCore.process(payload)
  }

}

const JuspayCards = {
  addNewCard: (orderId: string, clientAuthToken: string, cardSecurityCode: string, cardNo: string, expiryDate: string, saveToLocker: boolean) => {
    const [expiryMonth, expiryYear] = expiryDate.split('/')
    const payload = {
      orderId,
      clientAuthToken,
      action: 'cardTxn',
      cardSecurityCode,
      endUrls: [config.PAYMENT_RETURN_URL],
      paymentMethod: getCardType(cardNo),
      cardNumber: cardNo,
      cardExpMonth: expiryMonth,
      cardExpYear: expiryYear,
      saveToLocker,
      tokenize: saveToLocker
    }
    return JuspayCore.process(payload)
  },

  getSavedCard: (orderId: string, clientAuthToken: string, cardSecurityCode: string, cardToken: string, cardIsin: string, cvvLessSupport = false) => {
    const cvvPayload = cvvLessSupport ? {} : { cardSecurityCode }
    const payload = {
      orderId,
      clientAuthToken,
      action: 'cardTxn',
      ...cvvPayload,
      endUrls: [config.PAYMENT_RETURN_URL],
      cardToken,
      paymentMethod: getCardType(cardIsin)
    }
    return JuspayCore.process(payload)
  }
}

const JuspayInternetBanking = {

  netBanking: (orderId: string, clientAuthToken: string, paymentMethod: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      action: 'nbTxn',
      paymentMethod,
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return JuspayCore.process(payload)
  }

}

export const Juspay = {
  init: JuspayCore.init,
  initiateHyperSdk: JuspayCore.initiateHyperSdk,
  terminate: JuspayCore.terminate,
  addListeners: JuspayCore.addListeners,

  addNewCard: JuspayCards.addNewCard,
  getSavedCard: JuspayCards.getSavedCard,

  netBanking: JuspayInternetBanking.netBanking,

  getAvailableApps: JuspayApps.getAvailableApps,
  upiCollect: JuspayApps.upiCollect,
  upiIntent: JuspayApps.upiIntent,
  wallet: JuspayApps.wallet,
  isAppReady: JuspayApps.isAppReady,
  paytmAllInOne: JuspayApps.paytmAllInOne
}
