import { PaymentModes, PaymentMethods } from './index'

const card = { cardNo: '', expiryDate: '', name: '', paymentOptionId: '', cvv: '' }
export const paymentStatusInfo = {
  amount: '',
  createdDate: '',
  depositCode: null,
  paymentStatus: '',
  txnid: '',
  updatedDate: '',
  tickets: [],
  rcb: ''
}

export const juspayOrderInfo = {
  id: '',
  orderId: '',
  clientAuthToken: '',
  clientTokenExpiry: 0
}

export const PaymentStoreData = {
  paymentModes: [PaymentModes.JUSPAY],
  selectedPaymentMode: PaymentModes.NONE,
  paymentMethods: {
    cardStore: {
      cardList: [card],
      selectedCardCVV: '',
    },
    upiStore: {
      UPIList: [{ paymentOptionId: '', id: '', provider: '' }],
    },
    netBankingStore: {
      bankList: [{ label: '', value: '' }],
      lastUsed: { label: '', value: '' },
      searchedText: ''
    },
    walletStore: {
      walletsList: [],
      searchedText: ''
    }
  },
  selectedPaymentMethod: PaymentMethods.NONE,
  paymentStatusInfo: paymentStatusInfo,
  selectedPaymentMethodId: '',
  amount: 0,
  appliedDepositCode: '',
  minDepositForApplyiedCode: 0,
  newCard: card,
  paymentUrl: '',
  selectedCardCvv: '',
  selectedNetBankingCode: '',
  newUPI: '',
  juspayCustomerId: '',
  juspayOrderInfo
}
