import { Keyboard } from 'react-native'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { PaymentModes } from '@constants'
import { PaymentService } from '@services'
import { useState } from 'react'
import { useStores } from '@models'
import { config } from '@config'

export const useDeposit = () => {
  const [depositInProcess, setDepositProcessStatus] = useState(false)
  const [isDepositInitiated, setDepositInitiated] = useState(false)
  const store = useStores()
  const { amount, selectedPaymentMode, customerId, appliedDepositCode } = store.PaymentStore
  const { userId } = store.AuthStore

  const onDeposit = async (cb: (clientAuthToken, orderId) => any) => {
    Keyboard.dismiss()
    setDepositInitiated(true)
    setDepositProcessStatus(true)
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_REQUESTED, store.AuthStore, {
      clicked_item_text: 'Add Cash',
      selected_amount: amount,
      deposit_code: appliedDepositCode || ''
    })
    const orderInfo = await store.PaymentStore.depositCash()
    if (selectedPaymentMode === PaymentModes.JUSPAY) {
      // Order info is different for different payment gateway
      const { clientAuthToken = '', clientTokenExpiry = '', orderId = '' } = orderInfo
      if (clientTokenExpiry > +new Date() && orderId) {
        await cb?.(clientAuthToken, orderId)
      }
    } else if (selectedPaymentMode === PaymentModes.RAZORPAY) {
      const { orderId = '', customerDetails = {}, amount = 0, txnId = '' } = orderInfo
      // Need customer mobile, email and id for RazorPay payments
      const { email, mobile = '' } = customerDetails
      const emailId = email || config.PAYMENT_CONFIG.EMAIL_ID.replace('__USERID__', userId)
      PaymentService.setAdditionalInfo({ email: emailId, mobile, id: customerId }, { amount, txnId })
      await cb?.(null, orderId)
    } else {
      // PAYU, no need to handle the callback
    }
    setDepositProcessStatus(false)
  }

  return { depositInProcess, isDepositInitiated, onDeposit }
}
