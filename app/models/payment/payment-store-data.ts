import { PaymentModes, PaymentMethods } from './index'

export const PaymentStoreData = {
  paymentModes: [PaymentModes.PAYU],
  selectedPaymentMode: PaymentModes.NONE,
  paymentMethods: {
    cardStore: {
      cardList: [{ cardNo: '', expiryDate: '', name: '', paymentOptionId: '', cvv: '' }],
      selectedCardCVV: '',
    },
    upiStore: {
      UPIList: [{ paymentOptionId: '', id: '', provider: '' }],
    },
    netBankingStore: {
      bankList: [{ label: '', value: '' }],
      lastUsed: { label: '', value: '' },
    },
  },
  selectedPaymentMethod: PaymentMethods.NONE,
  selectedPaymentMethodId: '',
  amount: '',
  appliedDepositCode: '',
}
