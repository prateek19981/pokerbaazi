import { Juspay } from '../juspay-payment'
import { PaymentModes } from '@constants'
import { RazorpayPayment } from '../razorpay-payment/razorpay-payments'

export const PaymentService = {
  paymentGateway: PaymentModes.JUSPAY,

  init: (paymentGateway, errorListener, successListener) => {
    if (paymentGateway === PaymentModes.RAZORPAY) {
      PaymentService.paymentGateway = PaymentModes.RAZORPAY
      return RazorpayPayment.init(errorListener, successListener)
    }
    PaymentService.paymentGateway = PaymentModes.JUSPAY
    return Juspay.init(errorListener, successListener)
  },

  setAdditionalInfo: (customerDetails, orderDetails) => {
    if (PaymentService.paymentGateway === PaymentModes.RAZORPAY) {
      RazorpayPayment.setAdditionalInfo(customerDetails, orderDetails)
    }
  },

  initSDK: async (customerId) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      const { status = '' } = await Juspay.initiateHyperSdk(customerId)
      return status === 'success'
    } else {
      // return await RazorpayPayment.initSDK()
      return true
    }
  },

  getAvailableUpiApps: async () => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      const { availableApps = [] } = await Juspay.getAvailableApps()
      return availableApps.map(app => ({ name: app.appName, code: app.appName, ...app }))
    } else if (PaymentService.paymentGateway === PaymentModes.RAZORPAY) {
      const availableApps = await RazorpayPayment.getAvailableApps()
      return availableApps.map((app) => {
        if (typeof app.appName === 'object') app = app.appName || {}
        return { name: app.appName, code: app.appName, ...app, iconBase64: '', packageName: app.packageName || app.appPackageName }
      })
    }
    return []
  },

  terminate: () => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      return Juspay.terminate
    }
    return () => {}
  },

  payWithNetBanking: async (orderId, clientAuthToken, bank) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      return await Juspay.netBanking(orderId, clientAuthToken, bank)
    } else {
      // RazorPay
      return await RazorpayPayment.netBanking(orderId, bank)
    }
  },

  payWithCard: async (orderId, clientAuthToken, card) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      return await Juspay.getSavedCard(orderId, clientAuthToken, card.cvv, card.paymentOptionId, card.cardIsin, card?.cvvLessSupport)
    } else {
      // RazorPay
      return await RazorpayPayment.card(orderId, card.cvv, card.paymentOptionId)
    }
  },

  payWithUpiIntent: async (orderId, clientAuthToken, app) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      return await Juspay.upiIntent(orderId, clientAuthToken, app.packageName)
    } else {
      // RazorPay
      return await RazorpayPayment.upiIntent(orderId, app.packageName)
    }
  },

  payWithWallet: async (orderId, clientAuthToken, wallet) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      let status = false
      if (wallet === 'PAYTM') {
        const res = await Juspay.isAppReady()
        status = res.status
      }
      if (status) {
        await Juspay.paytmAllInOne(orderId, clientAuthToken, true)
      } else {
        return await Juspay.wallet(orderId, clientAuthToken, wallet)
      }
      return true
    } else {
      // RazorPay
      return await RazorpayPayment.wallet(orderId, wallet)
    }
  },

  addNewCard: (orderId, clientAuthToken, cvv, cardNo, expiryDate, saveCard) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      return Juspay.addNewCard(orderId, clientAuthToken, String(cvv), String(cardNo), expiryDate, saveCard)
    } else {
      // RazorPay
      return RazorpayPayment.addNewCard(orderId, cvv, cardNo, expiryDate, saveCard)
    }
  }
}
