import Razorpay from 'react-native-customui'

export const RazorpayPayment = {
  errorHandler: undefined,
  successHandler: undefined,
  key: undefined,

  init: (onError, onSuccess) => {
    RazorpayPayment.errorHandler = onError
    RazorpayPayment.successHandler = onSuccess
    RazorpayPayment.key = "rzp_test_1DP5mmOlF5G5ag"
  },

  process: async (payload) => {
    return Razorpay.open(payload)
      .then(response => {
        RazorpayPayment.successHandler(response)
      })
      .catch(({ code, error }) => {
        let aborted = false
        let customError = ''
        if (code === 1) {
          aborted = true
          customError = 'You have aborted the transaction'
        } else {
          customError = error?.description
        }
        RazorpayPayment.errorHandler({ aborted, customError, code, error })
      })
  },

  netBanking: async (orderId, bank, amount = 500) => {
    const payload = {
      currency: 'INR',
      key_id: RazorpayPayment.key,
      amount: amount * 100,
      email: 'void@razorpay.com',
      contact: '9999999123',
      method: 'netbanking',
      bank
    }
    return RazorpayPayment.process(payload)
  }
}
