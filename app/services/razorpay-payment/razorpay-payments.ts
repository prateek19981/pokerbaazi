import Razorpay from 'react-native-customui'
import { Sentry } from '@services'
import { Logger } from '@baazi-games/rn-services-logger/index'

enum RazorpayPaymentMethods {
  NetBanking = 'netbanking',
  Wallet = 'wallet',
  Card = 'card',
  UPI = 'upi',
}

export const RazorpayPayment = {
  errorHandler: undefined,
  successHandler: undefined,
  key: undefined,
  orderDetails: {
    txnId: '',
    amount: 0,
  },
  customerDetails: {
    id: '',
    mobile: '',
    email: ''
  },

  init: (onError, onSuccess) => {
    RazorpayPayment.errorHandler = onError
    RazorpayPayment.successHandler = onSuccess
    RazorpayPayment.key = "rzp_test_IbgIoIpWrKea5n"
  },

  initSDK: async () => {
    return Razorpay.initRazorpay(RazorpayPayment.key)
  },

  setAdditionalInfo: (customerDetails, orderDetails) => {
    RazorpayPayment.customerDetails = customerDetails
    // Storing orderId, to send it back to UI from success handler
    RazorpayPayment.orderDetails = orderDetails
  },

  process: async (method: RazorpayPaymentMethods, payload) => {

    // Adding common options here
    payload = {
      key_id: RazorpayPayment.key,
      email: RazorpayPayment.customerDetails.email,
      contact: RazorpayPayment.customerDetails.mobile,
      amount: RazorpayPayment.orderDetails.amount,
      currency: 'INR',
      method,
      ...payload
    }

    try {
      const response = await Razorpay.open(payload)
      RazorpayPayment.successHandler({ ...response, orderId: RazorpayPayment.orderDetails.txnId })
    } catch (e) {
      let errorMessage
      // Two formats of error messages are received.
      // Error description is in JSON format on Android vs string format on iOS
      try {
        errorMessage = JSON.parse(e?.description)
      } catch (err) {
        errorMessage = e
      }
      const description = errorMessage?.error?.description || "Something went wrong"
      let aborted = false
      let customError = ''
      if (e?.code === 1 || description === "Payment processing cancelled by user") {
        aborted = true
        customError = 'You have aborted the transaction'
      } else if (method === RazorpayPaymentMethods.Card && errorMessage?.error?.reason === "input_validation_failed") {
        customError = 'Invalid card details'
      } else {
        customError = description
      }
      Sentry.log(`Payment failed - RazorPay, ${JSON.stringify(e || {})}`)
      Logger.error(`Payment failed - RazorPay, ${JSON.stringify(e || {})}`)
      RazorpayPayment.errorHandler({ aborted, customError, code: e.code, error: e })
    }
  },

  getAvailableApps: async () => {
    try {
      const response = await Razorpay.getAppsWhichSupportUPI()
      return response?.data || []
    } catch (error) {
      Sentry.log(`Failed to fetch available UPI apps - RazorPay, ${error}`)
      Logger.error(`Failed to fetch available UPI apps - RazorPay, ${error}`)
      return []
    }
  },

  netBanking: async (orderId, bank) => {
    const payload = {
      order_id: orderId,
      bank,
    }
    return RazorpayPayment.process(RazorpayPaymentMethods.NetBanking, payload)
  },

  wallet: async (orderId, wallet) => {
    const payload = {
      order_id: orderId,
      wallet,
    }
    return RazorpayPayment.process(RazorpayPaymentMethods.Wallet, payload)
  },

  card: async (orderId, cvv, savedCardToken) => {
    const payload = {
      order_id: orderId,
      card: {
        cvv
      },
      token: savedCardToken,
    }
    return RazorpayPayment.process(RazorpayPaymentMethods.Card, payload)
  },

  addNewCard: async (orderId, cvv, cardNo, expiryDate, save = true) => {
    const [expiryMonth, expiryYear] = expiryDate.split("/")
    const payload = {
      order_id: orderId,
      customer_id: RazorpayPayment.customerDetails.id,
      save: save ? 1 : 0,
      card: {
        number: cardNo,
        expiry_month: expiryMonth,
        expiry_year: expiryYear,
        cvv,
      }
    }
    return RazorpayPayment.process(RazorpayPaymentMethods.Card, payload)
  },

  upiIntent: async (orderId, app) => {
    const payload = {
      order_id: orderId,
      upi_app_package_name: app,
      "_[flow]": "intent"
    }
    return RazorpayPayment.process(RazorpayPaymentMethods.UPI, payload)
  }
}
