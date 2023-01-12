import { Juspay } from '../juspay-payment'
import { PaymentModes } from '@constants'
import { RazorpayPayment } from '../razorpay-payment/razorpay-payment'

const BankMap = {
  'NB_AXIS': {
    [PaymentModes.JUSPAY]: 'NB_AXIS',
    [PaymentModes.RAZORPAY]: 'UTIB',
  },
  'NB_ICICI': {
    [PaymentModes.JUSPAY]: 'NB_ICICI',
    [PaymentModes.RAZORPAY]: 'ICIC',
  },
  'NB_KOTAK': {
    [PaymentModes.JUSPAY]: 'NB_KOTAK',
    [PaymentModes.RAZORPAY]: 'KKBK',
  },
  'NB_YESB': {
    [PaymentModes.JUSPAY]: 'NB_YESB',
    [PaymentModes.RAZORPAY]: 'YESB',
  },
  'NB_SBI': {
    [PaymentModes.JUSPAY]: 'NB_SBI',
    [PaymentModes.RAZORPAY]: 'SBIN',
  }
}

export const PaymentService = {
  paymentGateway: PaymentModes.JUSPAY,

  init: async (paymentGateway, errorListener, successListener) => {
    PaymentService.paymentGateway = PaymentModes.RAZORPAY // paymentGateway
    console.log(paymentGateway, "paymentGateway")
    if (PaymentService.paymentGateway === PaymentModes.RAZORPAY) {
      return RazorpayPayment.init(errorListener, successListener)
    }
    return Juspay.init(errorListener, successListener)
  },

  initSDK: async (customerId) => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      const { status = '' } = await Juspay.initiateHyperSdk(customerId)
      return status === 'success'
    } else {
      return true
    }
  },

  getPaymentMethods: async () => {
    if (PaymentService.paymentGateway === PaymentModes.JUSPAY) {
      const { availableApps = [] } = await Juspay.getAvailableApps()
      return { availableApps }
    }
    else {
      return { availableApps: [] }
    }
  },

  terminate: () => {
    return Juspay.terminate
  },

  payWithNetBanking: async (orderId, clientAuthToken, bank, amount?) => {
    if (PaymentService.paymentGateway === PaymentModes.RAZORPAY) {
      console.log("Here 3", bank)
      return await RazorpayPayment.netBanking(orderId, BankMap[bank][PaymentModes.RAZORPAY], amount)
    }
    return await Juspay.netBanking(orderId, clientAuthToken, BankMap[bank][PaymentModes.JUSPAY])
  },

  payWithCard: async (orderId, clientAuthToken, card) => {
    return await Juspay.getSavedCard(orderId, clientAuthToken, card.cvv, card.paymentOptionId, card.cardNo)
  },

  payWithUPI: async (orderId, clientAuthToken, app) => {
    return Juspay.upiIntent(orderId, clientAuthToken, app)
  },

  payWithWallet: async (orderId, clientAuthToken, wallet) => {
    const { status } = await Juspay.isAppReady()
    if (status) {
      await Juspay.paytmAllInOne(orderId, clientAuthToken, true)
    } else {
      return await Juspay.wallet(orderId, clientAuthToken, wallet)
    }
    return true
  }
}
