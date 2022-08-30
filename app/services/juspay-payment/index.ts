import { NativeEventEmitter, NativeModules, Platform, BackHandler } from 'react-native'
import HyperSdkReact from 'hyper-sdk-react'
import { capitalize } from 'lodash'
import { config } from '@config'
import { getCardType, Device } from '@utils'

export class Juspay {
  /**
   *
   *
   * @static
   * @type {Juspay}
   * @memberof Juspay
   */
  static _instance: Juspay

  readonly config: any
  readonly requests: any
  private hyperEventListener: any
  private errorListener: (err) => void
  private successListener: (payload) => void

  constructor() {
    const { service, apiKey, merchantId } = config.JUSPAY_CONFIG
    this.config = {
      service,
      apiKey,
      merchantId,
      clientId: `${merchantId}_${Platform.OS}`
    }
    this.requests = {}
    this.hyperEventListener = null
    this.errorListener = () => {}
    this.successListener = () => {}
  }

  /**
   *
   *
   * @static
   * @memberof Juspay
   */
  static getInstance = () => {
    if (!Juspay._instance) {
      Juspay._instance = new Juspay()
    }
    return Juspay._instance
  }

  process = (payload) => {
    const requestId = this.uuidv4()
    HyperSdkReact.process(JSON.stringify({ requestId, service: this.config.service, payload }))
    return new Promise<any>((resolve, reject) => {
      this.requests[requestId] = {
        resolve,
        reject
      }
    })
  }

  getAvailableApps = () => {
    const payload = {
      "action": "upiTxn",
      "orderId": "121105718572130043",
      "getAvailableApps": true,
      "showLoader": true
    }
    return this.process(payload)
  }

  /**
   *
   *
   * To initiate the hyper sdk engine
   * @memberof Juspay
   */
  initiateHyperSdk = (customerId: string) => {
    const requestId = this.uuidv4()
    const payload = {
      requestId,
      service: this.config.service,
      betaAssets: false,
      payload: {
        action: 'initiate',
        merchantId: this.config.merchantId,
        clientId: this.config.clientId,
        customerId,
        environment: Device.isProd ? 'prod' : 'sandbox',
        merchantLoader: true
      }
    }
    HyperSdkReact.initiate(JSON.stringify(payload))
    return new Promise<any>((resolve, reject) => {
      this.requests[requestId] = {
        resolve,
        reject
      }
    })
  }

  /**
   *
   *
   * To creating instance and fetch the changes
   * @memberof Juspay
   */
  init = (errorListener: (data) => void, successListener: (data) => void) => {
    const eventEmitter = new NativeEventEmitter(NativeModules.HyperSdkReact)
    this.hyperEventListener = eventEmitter.addListener('HyperEvent', this.eventListener)
    BackHandler.addEventListener('hardwareBackPress', () => {
      return !HyperSdkReact.isNull() && HyperSdkReact.onBackPressed()
    })
    HyperSdkReact.preFetch(JSON.stringify({ service: this.config.service, betaAssets: false, payload: { clientId: this.config.clientId } }))
    HyperSdkReact.createHyperServices()
    this.errorListener = errorListener
    this.successListener = successListener
  }

  terminate = () => {
    HyperSdkReact.terminate()
    if (this.hyperEventListener) {
      this.hyperEventListener.remove()
    }
    BackHandler.removeEventListener('hardwareBackPress', () => null)
  }

  newCard = (orderId: string, clientAuthToken: string, cardSecurityCode: string, cardNo: string, expiryDate: string, saveToLocker: boolean) => {
    const [expiryMonth, expiryYear] = expiryDate.split('/')
    const payload = {
      orderId,
      clientAuthToken,
      action: "cardTxn",
      cardSecurityCode,
      endUrls: [config.PAYMENT_RETURN_URL],
      paymentMethod: getCardType(cardNo),
      cardNumber: cardNo,
      cardExpMonth: expiryMonth,
      cardExpYear: expiryYear,
      saveToLocker
    }
    return this.process(payload)
  }

  savedCard = (orderId: string, clientAuthToken: string, cardSecurityCode: string, cardToken: string, cardNo: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      action: "cardTxn",
      cardSecurityCode,
      endUrls: [config.PAYMENT_RETURN_URL],
      cardToken,
      paymentMethod: getCardType(cardNo)
    }
    return this.process(payload)
  }

  netBanking = (orderId: string, clientAuthToken: string, paymentMethod: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      action: "nbTxn",
      paymentMethod,
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return this.process(payload)
  }

  upiCollect = (orderId: string, clientAuthToken: string, custVpa: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      custVpa,
      upiSdkPresent: false,
      displayNote: "UPI Collect",
      action: "upiTxn",
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return this.process(payload)
  }

  upiIntent = (orderId: string, clientAuthToken: string, packageName: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      upiSdkPresent: true,
      displayNote: "UPI Intent",
      action: "upiTxn",
      payWithApp: packageName,
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return this.process(payload)
  }

  wallet = (orderId: string, clientAuthToken: string, paymentMethod: string) => {
    const payload = {
      orderId,
      clientAuthToken,
      paymentMethod,
      action: "walletTxn",
      endUrls: [config.PAYMENT_RETURN_URL]
    }
    return this.process(payload)
  }

  isAppReady = (sdkPresent = 'ANDROID_PAYTM') => {
    const payload = {
      "action": "isDeviceReady",
      sdkPresent
    }
    return this.process(payload)
  }

  paytmAllInOne = (orderId: string, clientAuthToken: string, isPaytmAppExist: boolean) => {
    const payload = {
      orderId,
      clientAuthToken,
      "action": "walletTxn",
      "paymentMethod": "PAYTM",
      "endUrls": [config.PAYMENT_RETURN_URL],
    }
    if (isPaytmAppExist) {
      payload["sdkPresent"] = "ANDROID_PAYTM"
    }
    return this.process(payload)
  }

  uuidv4 = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  eventListener = (resp) => {
    const { requestId, payload, errorCode, error, errorMessage } = JSON.parse(resp).payload
    const { orderId, action } = payload || {}
    if (requestId && this.requests[requestId]) {
      this.requests[requestId].resolve(payload)
      delete this.requests[requestId]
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
        juspayError = capitalize(errorMessage.split("_").join(" "))
      }
      this.errorListener({ isAborted, juspayError, errorCode, error, errorMessage })
    } else if (orderId && action) {
      this.successListener(payload)
    }
  }
}
