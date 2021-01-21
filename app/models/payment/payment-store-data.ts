import { PaymentModes, PaymentMethods } from './index'
import { types } from 'mobx-state-tree'

const card = { cardNo: '', expiryDate: '', name: '', paymentOptionId: '', cvv: '' }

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
  paymentStatusInfo: {
    amount: '',
    createdDate: '',
    depositCode: null,
    paymentStatus: '',
    txnid: '',
    updatedDate: '',
    tickets: [],
    rcb: []
  },
  selectedPaymentMethodId: '',
  amount: 0,
  appliedDepositCode: '',
  minDepositForApplyiedCode: 0,
  newCard: card,
  paymentUrl: '',
  selectedCardCvv: '',
  selectedNetBankingCode: '',
  newUPI: ''
}
