import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { CardStore, NetBankingStore, UPIStore } from './payment-method-store'
import { SnackbarModel, SnackbarStatusEnum, DialogStateEnum, DialogModel } from '../constants'

export enum PaymentModes {
  PAYU = 'payu_seamless',
  CASHFREE = 'cashfree',
  PAYTM = 'paytm',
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
    amount: types.string,
    appliedDepositCode: types.string,
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    isDepositValid: false,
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
      self.paymentMethods.cardStore.addNewCard(card)
    }

    const showDialog = (screenId: string, status, header?: string, message?: string) => {
      self.dialogs.put({ id: screenId, status, header, message })
    }

    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }

    const getPaymentStoreData = flow(function* (screenId: string) {
      self.isPaymentGatewayLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        const response = yield Api.getPaymentGateway()
        const { msg } = response
        const { paymentModes, bankStore, cardList, UPIList } = msg
        const isPayUMode = paymentModes.includes(PaymentModes.PAYU)
        updatePaymentModes(paymentModes)
        const selectedPaymentMode = isPayUMode ? PaymentModes.PAYU : PaymentModes.NONE
        updateSelectedPaymentMode(selectedPaymentMode)
        updatepaymentMethods({ bankStore, cardList, UPIList })
        self.isPaymentGatewayLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch (error) {
        self.isPaymentGatewayLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getPaymentStoreDataFailed' })
        // console.log('account-api-invokes.getPaymentStoreData.failed')
      }
    })

    const validateDepositAmount = flow(function* (screenId: string) {
      /* eslint-disable */
      const payload = { amount: self.amount, deposit_code: self.appliedDepositCode }
      self.isValidateDepositAmountLoading = true
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        yield Api.validateDepositAmount(payload)
        updateIsDepositValid(true)
        self.isValidateDepositAmountLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
      } catch ({ message }) {
        updateIsDepositValid(false)
        self.isValidateDepositAmountLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.validateDepositAmountFailed',
        })
        const header = 'Failed'
        showDialog(screenId, DialogStateEnum.FAILURE, header, message)
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    /*paymentButtonClick() {
      const { selectedPaymentMode, selectedPaymentMethod, selectedPaymentMethodId } = self

      // TODO : Will be removed with further flow implementation.

      const form = document.createElement('form')
      form.action = 'https://test.payumoney.com/sandbox/payment/seamlessPayment'
      form.method = 'post'
      const data = [
        { name: 'key', value: 'Z2TbcmvU' },
        { name: 'txnid', value: '11' },
        { name: 'amount', value: '10' },
        { name: 'productinfo', value: 'test' },
        { name: 'firstname', value: 'sahil' },
        { name: 'email', value: 'test@test.com' },
        { name: 'phone', value: '6565454544' },
        { name: 'pg', value: 'NB' },
        { name: 'bankcode', value: 'ICIB' },
        { name: 'surl', value: 'http://localhost:3000/home/add-money/payment' },
        { name: 'furl', value: 'http://localhost:3000/home/add-money/payment' },
        { name: 'curl', value: 'http://localhost:3000/home/add-money/payment' },
        {
          name: 'hash',
          value:
          /!* eslint-disable *!/
            'c3b9748d32914993689d157e7b072384dd923b9a4851a54c040210838fd1523132381008824ddf5be41a1a889d72468ff845979eca46143be1ea00ef5bc8500c',
        },
      ]
      data.forEach((item) => {
        const el = document.createElement('input')
        el.type = 'hidden'
        el.name = item.name
        el.value = item.value
        form.appendChild(el)
      })

      console.log(
        'Selected payment method',
        form,
        selectedPaymentMode,
        selectedPaymentMethod,
        selectedPaymentMethodId,
      )
      document.body.appendChild(form)
      form.submit()
    },*/

    return {updateSelectedCardCVV, updateDepositAmount, updateAppliedDepositCode, updateSelectedPaymentMode,
      updateSelectedPaymentMethod, updateSelectedPaymentMethodId, updatePaymentModes, updatepaymentMethods, addNewCard,
      showDialog, hideDialog, getPaymentStoreData, validateDepositAmount, clearRequests, removeRequest }
  })

export default PaymentStore
