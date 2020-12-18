import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { CardStore, NetBankingStore, UPIStore, card } from './payment-method-store'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel } from '../constants'

export enum PaymentModes {
  PAYU = 'payu_seamless',
  CASHFREE = 'cashfree',
  PAYTM = 'paytm',
  JUSPAY = 'juspay',
  NONE = 'none',
}

export enum PaymentMethods {
  CARD = 'card',
  UPI = 'upi',
  NETBANKING = 'netbanking',
  NONE = 'none',
}

const PaymentStore = types
  .model('PaymentStore', {
    paymentModes: types.array(
      types.enumeration<PaymentModes>('paymentModes', Object.values(PaymentModes)),
    ),
    selectedPaymentMode: types.enumeration<PaymentModes>(
      'paymentModes',
      Object.values(PaymentModes),
    ),
    paymentMethods: types.model('PaymentMethods', {
      cardStore: CardStore,
      upiStore: UPIStore,
      netBankingStore: NetBankingStore,
    }),
    selectedPaymentMethod: types.enumeration<PaymentMethods>(
      'PaymentMethods',
      Object.values(PaymentMethods),
    ),
    selectedPaymentMethodId: types.string,
    amount: types.number,
    appliedDepositCode: types.maybeNull(types.string),
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
    newCard: card
  })
  .volatile(() => ({
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    isDepositValid: false,
    isDepositingCash: false,
    isNewCardAdded: false,
    selectedNetBankingOption: { value: '', label: '' },
  }))
  .actions((self) => {

    const updateIsDepositValid = (value) => {
      self.isDepositValid = value
    }

    const updateSelectedCardCVV = (data) => {
      const { selectedPaymentMethodId } = self
      self.paymentMethods.cardStore.updateCard(data, selectedPaymentMethodId)
    }

    const updateDepositAmount = (amount) => {
      self.amount = amount
    }

    const updateAppliedDepositCode = (DepositCode) => {
      self.appliedDepositCode = DepositCode
    }

    const updateSelectedPaymentMode = (selectedPaymentMode) => {
      self.selectedPaymentMode = selectedPaymentMode
    }

    const updateSelectedNetBankingOption = (value) => {
      self.selectedNetBankingOption = value
    }

    const updateSelectedPaymentMethod = (selectedPaymentMethod) => {
      self.selectedPaymentMethod = selectedPaymentMethod
    }

    const updateSelectedPaymentMethodId = (selectedPaymentMethodId) => {
      self.selectedPaymentMethodId = selectedPaymentMethodId
    }

    const updatePaymentModes = (paymentModes) => {
      self.paymentModes = paymentModes
    }

    const updateCardStore = (cardList) => {
      self.paymentMethods.cardStore.updateCardList(cardList)
    }

    const updateNetBankingStore = (bankStore) => {
      const { bankList = [], lastUsed = '' } = bankStore
      self.paymentMethods.netBankingStore.updateBankList(bankList)
      self.paymentMethods.netBankingStore.updateLastUsed(lastUsed)
    }

    const updateUPIStore = (UPIList) => {
      self.paymentMethods.upiStore.updateUPIList(UPIList)
    }

    const updatepaymentMethods = ({ bankStore, cardList, UPIList }) => {
      updateCardStore(cardList)
      updateNetBankingStore(bankStore)
      updateUPIStore(UPIList)
    }

    const addNewCard = (card) => {
      self.newCard = card
    }

    const updateNewCardStatus = (status: boolean) => {
      self.isNewCardAdded = status
    }

    const showDialog = (screenId: string, status, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const getErrorMessage = (errorCode) => {
      switch (errorCode) {
        case 422007: return 'accountApi.addCashTransactionAmountLimitExceeded'
        case 422008: return 'accountApi.addCashDailyTransactionLimitExceeded'
        case 422009: return 'accountApi.addCashDailyCountLimitExceeded'
        case 422010: return 'accountApi.addCashWeeklyTransactionLimitExceeded'
        case 422011: return 'accountApi.addCashWeeklyCountLimitExceeded'
        case 422012: return 'accountApi.addCashMonthlyTransactionLimitExceeded'
        case 422013: return 'accountApi.addCashMonthlyCountLimitExceeded'
        case 422028: return 'accountApi.addCashMinimumDepositValidation'
        case 422029: return 'accountApi.addCashInvalidOfferCode'
        default: return 'accountApi.validateDepositAmountFailed'
      }
    }

    const getPaymentStoreData = flow(function* (screenId: string) {
      self.isPaymentGatewayLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const response = yield Api.getPaymentGateway()
        const { msg } = response
        const { paymentModes, bankStore, cardList, UPIList } = msg
        // updatePaymentModes(paymentModes)
        if (paymentModes.includes(PaymentModes.JUSPAY)) {
          updateSelectedPaymentMode(PaymentModes.JUSPAY)
        } else if (paymentModes.includes(PaymentModes.PAYU)) {
          updateSelectedPaymentMode(PaymentModes.PAYU)
        }
        updatepaymentMethods({ bankStore, cardList, UPIList })
        self.isPaymentGatewayLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isPaymentGatewayLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPaymentStoreDataFailed' })
      }
    })

    const validateDepositAmount = flow(function* (screenId: string) {
      const payload = { 'amount': self.amount, 'deposit_code': self.appliedDepositCode }
      self.isValidateDepositAmountLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        yield Api.validateDepositAmount(payload)
        updateIsDepositValid(true)
        self.isValidateDepositAmountLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        updateIsDepositValid(false)
        self.isValidateDepositAmountLoading = false
        const errorMeesage = getErrorMessage(error.code)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: errorMeesage })
      }
    })

    const depositCash = flow(function* (screenId: string) {
      const [expiryMonth, expiryYear] = self.newCard.expiryDate.split('/')
      const cardValues = self.isNewCardAdded ? {
        'card_number': self.newCard.cardNo,
        'name': self.newCard.name,
        'expiry_month': expiryMonth,
        'expiry_year': expiryYear,
      } : {
        'payment_option_id': ''
      }
      const payload = {
        'amount': self.amount,
        'code': self.appliedDepositCode,
        'gateway_code': self.selectedPaymentMode,
        'payment_method': self.selectedPaymentMethod,
        'save_payment_details': true,
        ...cardValues
        // 'vpa': '',
        // 'nb_code': ''
      }
      try {
        self.isDepositingCash = true
        const result = yield Api.postAddCash(payload)
        const { kind, msg } = result
        self.isDepositingCash = false
      } catch (error) {
        self.isDepositingCash = false
        if (error.code === 422039) {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.invalidPaymentMethod' })
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.depositCashFailed' })
        }
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      updateSelectedCardCVV,
      updateDepositAmount,
      updateAppliedDepositCode,
      updateSelectedPaymentMode,
      updateSelectedPaymentMethod,
      updateSelectedPaymentMethodId,
      updatePaymentModes,
      updatepaymentMethods,
      addNewCard,
      showDialog,
      hideDialog,
      getPaymentStoreData,
      validateDepositAmount,
      clearRequests,
      removeRequest,
      updateIsDepositValid,
      updateNewCardStatus,
      depositCash
    }
  })

export default PaymentStore
