import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { CardStore, NetBankingStore, UPIStore, card } from './payment-method-store'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel } from '../constants'

const PaymentStatusInfo = types.model('PaymentStatusInfo', {
  amount: types.string,
  createdDate: types.string,
  depositCode: types.maybeNull(types.string),
  paymentStatus: types.string,
  txnid: types.string,
  updatedDate: types.string,
  tickets: types.array(types.string),
  rcb: types.array(types.string)
})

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
    paymentStatusInfo: PaymentStatusInfo,
    selectedPaymentMethodId: types.string,
    amount: types.number,
    appliedDepositCode: types.maybeNull(types.string),
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
    newCard: card,
    selectedCardCvv: types.string,
    paymentUrl: types.string
  })
  .volatile(() => ({
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    isDepositValid: false,
    isDepositingCash: false,
    isNewCardAdded: false,
    selectedNetBankingOption: { value: '', label: '' },
    paymentParameters: { surl: '', furl: '', txnid: '' },
    isGettingPaymentStatus: false
  }))
  .actions((self) => {

    const updateIsDepositValid = (value) => {
      self.isDepositValid = value
    }

    const updateSelectedCardCVV = (cvv) => {
      self.selectedCardCvv = cvv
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

    const updatePaymentUrl = (url: string) => {
      self.paymentUrl = url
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
        // For now only payu has integrated
        updateSelectedPaymentMode(PaymentModes.PAYU)
        // Need to uncomment once juspay integrated
        // updatePaymentModes(paymentModes)
        // if (paymentModes.includes(PaymentModes.JUSPAY)) {
        //   updateSelectedPaymentMode(PaymentModes.JUSPAY)
        // } else if (paymentModes.includes(PaymentModes.PAYU)) {
        //   updateSelectedPaymentMode(PaymentModes.PAYU)
        // }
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

    const updatePaymentParameters = (data) => {
      const params = {
        'hash': data.hash,
        'key': data.key,
        'txnid': data.txnid,
        'amount': data.amount,
        'productinfo': data.productinfo,
        'firstname': data.first_name,
        'lastname': data.last_name,
        'email': data.email,
        'phone': data.mobile,
        'service_provider': data.gateway_code,
        'pg': data.payment_method,
        'bankcode': data.bank_code,
        'ccnum': data.card_number,
        'ccname': data.ccname,
        'ccexpmon': data.expiry_month,
        'ccexpyr': data.expiry_year,
        'ccvv': self.selectedCardCvv,
        'surl': data.surl,
        'furl': data.furl,
        udf1: data.udf1,
        udf2: data.udf2,
        // Below data still need to fetch from server
        'deposit_code': "",
      }
      self.paymentParameters = params
      updatePaymentUrl(data.redirect_url)
    }

    const clearPaymentState = () => {
      updatePaymentUrl('')
      updateSelectedNetBankingOption({ value: '', label: '' })
    }

    const depositCash = flow(function* (screenId: string) {
      const [expiryMonth, expiryYear] = self.newCard.expiryDate.split('/')
      const cardValues = self.isNewCardAdded ? {
        'card_number': self.newCard.cardNo,
        'name': self.newCard.name,
        'expiry_month': expiryMonth,
        'expiry_year': expiryYear,
        'cvv': self.selectedCardCvv
      } : {
        'payment_option_id': self.selectedPaymentMethodId,
        'cvv': self.selectedCardCvv
      }
      const payload = {
        'amount': self.amount,
        'code': self.appliedDepositCode,
        'gateway_code': self.selectedPaymentMode,
        'payment_method': self.selectedPaymentMethod,
        'save_payment_details': true,
        'nb_code': self.selectedNetBankingOption.value,
        ...cardValues
        // 'vpa': '',
      }
      try {
        self.isDepositingCash = true
        const result = yield Api.postAddCash(payload)
        const { kind, msg } = result
        const { data } = msg?.response || {}
        updatePaymentParameters(data)
        self.isDepositingCash = false
      } catch (error) {
        self.isDepositingCash = false
        if (error.code === 422039) {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.invalidPaymentMethod' })
        } else if (error.code === 422038) {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.invalidPaymentGateway' })
        } else {
          self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.depositCashFailed' })
        }
      }
    })

    const getPaymentStatus = flow(function* (screenId: string) {
      try {
        self.isGettingPaymentStatus = true
        const payload = [{ key: 'txn_id', value: self.paymentParameters.txnid }]
        const result = yield Api.getPaymentStatus(payload)
        self.paymentStatusInfo = result.msg
        self.isGettingPaymentStatus = false
      } catch (error) {
        self.isGettingPaymentStatus = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.fetchPaymentStatusFailed' })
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
      depositCash,
      updatePaymentUrl,
      getPaymentStatus,
      updateSelectedNetBankingOption,
      clearPaymentState
    }
  })

export default PaymentStore
