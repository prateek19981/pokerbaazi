import { useState } from 'react'
import { Keyboard } from 'react-native'

import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { PaymentMethodModes, PaymentModes } from '@constants'
import { PaymentService } from '@services'
import { useStores } from '@models'
import { config } from '@config'

export const useDeposit = () => {
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const [isDepositInitiated, setDepositInitiated] = useState(false)
  const store = useStores()
  const { amount, selectedPaymentMode, customerId, appliedDepositCode } = store.PaymentStore
  const { userId } = store.AuthStore

  const onDeposit = async (paymentMethod: string, cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
    setDepositInitiated(true)
    setDepositProcessStatus(true)
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_REQUESTED, store.AuthStore, {
      clicked_item_text: 'Add Cash',
      selected_amount: amount,
      deposit_code: appliedDepositCode || ''
    })
    paymentMethod = (paymentMethod === PaymentMethodModes.NETBANKING) ? 'nb' : paymentMethod.toLowerCase()
    let orderInfo = await store.PaymentStore.depositCash(paymentMethod)
    if (orderInfo?.user_location_required) {
      orderInfo = await store.PaymentStore.depositCash(paymentMethod, true)
    }
    if (selectedPaymentMode === PaymentModes.JUSPAY) {
      // Order info is different for different payment gateway
      const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = orderInfo
      if (clientTokenExpiry > +new Date() && orderId) {
        await cb?.(clientAuthToken, orderId)
      } else {
        setDepositInitiated(false)
      }
    } else if (selectedPaymentMode === PaymentModes.RAZORPAY) {
      const { orderId = '', amount: payAmount = 0, txnId = '' } = orderInfo
      // Need customer mobile, email and id for RazorPay payments
      const emailId = config.PAYMENT_CONFIG.EMAIL_ID.replace('__USERID__', userId)
      PaymentService.setAdditionalInfo({
        email: emailId,
        mobile: String(userId).padStart(10, '4'),
        id: customerId
      },
      { amount: payAmount, txnId })

      await cb?.(null, orderId)

    } else {
      // PAYU, no need to handle the callback
    }
    setDepositProcessStatus(false)
  }

  return { depositInProcess, isDepositInitiated, onDeposit }
}
