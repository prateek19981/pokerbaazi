import { flow, types } from 'mobx-state-tree'
import { sortBy } from 'lodash'

import { DIALOG_STATE, PaymentMethods, PaymentModes, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { Sentry } from '@services'

import { Api, ERROR_CODES } from '../../services/account-api'
import { withRootStore } from '../../models/extensions/with-root-store'

const MAX_POLLING_TIMER = 300 // seconds
const POLLING_INTERVAL = 5 // seconds

const defaultPaymentStatusInfo = {
  amount: '',
  createdDate: '',
  depositCode: '',
  paymentStatus: '',
  txnid: '',
  updatedDate: '',
  tickets: '',
  rcb: '',
  totalAmount: 0,
  depositCodeDesc: '',
  bonusStatus: '',
  releaseDocument: '',
  aadharDigilockerUrl: '',
  releaseMessage: '',
  userSelectedState: '',
  digiLockerUrlError: '',
  fppBonus: 0,
  error: false,
}

const updateDataActions = (self) => ({
  setGatewayLoadingStatus: (isPaymentGatewayLoading: boolean) => {
    if (self.isPaymentGatewayLoading !== isPaymentGatewayLoading) {
      self.isPaymentGatewayLoading = isPaymentGatewayLoading
    }
  },

  updateAvailableApps: (availableApps = []) => {
    if (self.availableApps !== availableApps) {
      self.availableApps = availableApps
    }
    self.setGatewayLoadingStatus(false)
  },

  updateDepositAmount: (amount) => {
    if (self.amount !== amount) {
      self.amount = amount
    }
  },

  updateAppliedDepositCode: (appliedDepositCode = '', minDepositForAppliedCode = 0) => {
    if (self.appliedDepositCode !== appliedDepositCode) {
      self.appliedDepositCode = appliedDepositCode
    }
    if (self.minDepositForAppliedCode !== minDepositForAppliedCode) {
      self.minDepositForAppliedCode = minDepositForAppliedCode
    }
  },

  updateSelectedPaymentMode: (selectedPaymentMode) => {
    if (self.selectedPaymentMode !== selectedPaymentMode) {
      self.selectedPaymentMode = selectedPaymentMode
    }
  },

  updateSelectedNetBankingOption: (selectedNetBankingOption) => {
    if (self.selectedNetBankingOption !== selectedNetBankingOption) {
      self.selectedNetBankingOption = selectedNetBankingOption
    }
  },

  updateSelectedWallet: (selectedWallet) => {
    if (self.selectedWallet !== selectedWallet) {
      self.selectedWallet = selectedWallet
    }
  },

  updateSelectedPaymentMethod: (selectedPaymentMethod) => {
    if (self.selectedPaymentMethod !== selectedPaymentMethod) {
      self.selectedPaymentMethod = selectedPaymentMethod
    }
  },

  updateTransactionId: (txnid) => {
    if (!self.paymentParameters.some(pay => pay.txnid === txnid))
      self.paymentParameters.push({ txnid, surl: '', furl: '' })
    self.clearPaymentData()
    self.getCurrentPaymentStatus(txnid)
  },

  clearPaymentState: (isDetailsSubmitted = false, isAborted = false) => {
    self.lastTransaction = {
      timestamp: +new Date(),
      appliedDepositCode: self.appliedDepositCode,
      amount: self.amount,
      selectedPaymentMethod: self.selectedPaymentMethod,
      paymentStatus: !isDetailsSubmitted && !isAborted ? 'Failed' : '',
      minDepositForAppliedCode: self.minDepositForAppliedCode,
    }
    // self.pollingCount = 0
    self.paymentUrl = ''
    self.updateSelectedNetBankingOption({ value: '', label: '' })
    self.selectedWallet = { name: '', code: '' }
    self.orderInfo = { ...self.orderInfo, clientTokenExpiry: 0 }
    if (isDetailsSubmitted) {
      self.updateAppliedDepositCode('')
    }
  },

  clearLastTransaction: () => {
    self.lastTransaction = {}
  },

  removeTransaction: (txnID) => {
    self.pendingPaymentsData = self.pendingPaymentsData.filter(p => p.txnid !== txnID)
    self.paymentParameters = self.paymentParameters.filter(p => p.txnid !== txnID)
    if (!self.removedTransactionIds.includes(txnID))
      self.removedTransactionIds.push(`${txnID}`)
  },

  updateRemovedTransactions: () => {
    self.removedTransactionIds = self.removedTransactionIds.filter(r => self.pendingPaymentsData.some(p => `${p.txnid}` === `${r}`))
  },

  nudgePollingHandler: (value) => {
    self.nudgePolling = value
    self.clearGetPaymentStatusPolling()
  },

  clearPendingPaymentsData: () => {
    self.pendingPaymentsData = []
    self.paymentParameters = []
    self.removedTransactionIds = []
  },

  clearPaymentData: () => {
    self.paymentStatusInfo = defaultPaymentStatusInfo
  },
})

const paymentActions = (self) => ({
  getAddCashPayloads: () => {
    const paymentMethodPayloads = {
      amount: self.amount,
      code: self.appliedDepositCode,
      gateway_code: self.selectedPaymentMode,
      payment_method: self.selectedPaymentMethod,
    }
    switch (self.selectedPaymentMethod) {
      case 'card': {
        const [expiryMonth, expiryYear] = self.newCard.expiryDate.split('/')
        paymentMethodPayloads['card_number'] = self.newCard.cardNo
        paymentMethodPayloads['name'] = self.newCard.name
        paymentMethodPayloads['expiry_month'] = expiryMonth
        paymentMethodPayloads['expiry_year'] = expiryYear
        break
      }
      case 'netbanking': {
        paymentMethodPayloads['nb_code'] = self.selectedNetBankingOption.code
        break
      }
      case 'upi': {
        paymentMethodPayloads['vpa'] = self.newUPI
        break
      }
      case 'wallet': {
        paymentMethodPayloads['wallet_code'] = self.selectedWallet.code
        break
      }
    }
    return paymentMethodPayloads
  },

  depositCash: flow(function* () {
    try {
      let payload: any
      if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
        payload = self.getAddCashPayloads()
      } else {
        payload = { amount: self.amount, code: self.appliedDepositCode, gateway_code: self.selectedPaymentMode }
        if (self.selectedPaymentMethod === PaymentMethods.UPI) {
          payload['vpa'] = self.newUPI
        }
      }
      const { msg } = yield Api.postAddCash(payload)
      if (self.selectedPaymentMode === PaymentModes.PAYU) {
        if (!self.pendingPaymentsData.some(pay => pay.txnid === msg.paymentParams.txnid)) {
          if (self.selectedPaymentMethod === PaymentMethods.CARD) {
            self.pendingPaymentsData.push({ ...msg.paymentParams, ccvv: self.newCard.cvv })
          } else {
            self.pendingPaymentsData.push(msg.paymentParams)
          }
        }
        self.paymentUrl = msg.paymentUrl
      } else {
        self.orderInfo = msg
      }
      return self.orderInfo
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'depositCashFailed', sentryLogText: 'postAddCash' })
      return self.orderInfo
    }
  }),

  getPaymentStoreData: flow(function* () {
    self.setGatewayLoadingStatus(true)
    try {
      const response = yield Api.getPaymentGateway()
      const { msg } = response
      const { paymentModes, bankStore, cardList, UpiList, walletList, cardIconList } = msg
      self.paymentModes = paymentModes
      if (paymentModes.includes(PaymentModes.JUSPAY)) {
        self.updateSelectedPaymentMode(PaymentModes.JUSPAY)
      } else if (paymentModes.includes(PaymentModes.PAYU)) {
        self.updateSelectedPaymentMode(PaymentModes.PAYU)
      } else if (paymentModes.includes(PaymentModes.RAZORPAY)) {
        self.updateSelectedPaymentMode(PaymentModes.RAZORPAY)
      }

      const { bankList = [], lastUsed = '' } = bankStore
      self.updateBankList(bankList)
      self.updateLastUsed(lastUsed)
      self.updateCardList(cardList)
      self.updateUPIList(UpiList)
      self.updateWalletList(walletList)
      self.cardIcons = cardIconList

      if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
        self.setGatewayLoadingStatus(false)
      }
      return self.selectedPaymentMode
    } catch (error) {
      self.setGatewayLoadingStatus(false)
      self.rootStore.showApiError({
        error,
        defaultError: 'getPaymentStoreDataFailed',
        sentryLogText: 'getPaymentGateway',
      })
      return ''
    }
  }),

  validateDepositAmount: flow(function* () {
    const payload = { amount: self.amount, deposit_code: self.appliedDepositCode }
    self.isValidateDepositAmountLoading = true
    try {
      const { msg } = yield Api.validateDepositAmount(payload)
      self.customerId = msg.customerId
      self.isValidateDepositAmountLoading = false
      return true
    } catch (error) {
      self.isValidateDepositAmountLoading = false
      const dynamicValues = {}
      const errorText = self.rootStore.AppStaticConfigStore.getErrorText(error)
      switch (error?.code) {
        case ERROR_CODES.DEPOSIT_CODE_INVALID: {
          return self.rootStore.ToasterStore.showDialog(
            {
              status: DIALOG_STATE.FAILURE,
              message: errorText,
            },
            { translate: false, priority: ToasterPriority.HIGH },
          )
        }
        case ERROR_CODES.DEPOSIT_AMOUNT_INVALID:{
          return self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: errorText,
          }, { translate: false, priority: ToasterPriority.HIGH })
        }
        case ERROR_CODES.USER_FROM_BANNED_STATE:{
          return self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: errorText,
          }, { translate: false, priority: ToasterPriority.HIGH })
        }
        default:
          return self.rootStore.showApiError({
            error,
            dynamicValues,
            defaultError: 'validateDepositAmountFailed',
            sentryLogText: 'validateDepositAmount',
          })
      }
    }
  }),

  updatePaymentParameters: flow(function* (pendingPayments) {
    pendingPayments.forEach((payment, index) => {
      if (!self.paymentParameters.some(pay => pay.txnid === payment.txnID))
        self.paymentParameters.push({ txnid: payment.txnID, surl: '', furl: '' })
      if (index === pendingPayments.length - 1)
        self.getPaymentStatus()
      if (index === 0) {
        if (['Success', 'Failed'].includes(payment.status)) {
          self.clearGetPaymentStatusPolling()
          return
        }

        const remainingSeconds = MAX_POLLING_TIMER - parseInt(`${(new Date().getTime() - new Date(payment.createdOn).getTime()) / 1000}`)
        self.startPaymentStatusPolling(remainingSeconds > 0 ? remainingSeconds : 0)
      }
    })
  }),

  getPaymentStatus: flow(function* () {
    try {
      self.isGettingPaymentStatus = true

      if (self.paymentParameters?.length <= 0) return

      const txnIds = self.paymentParameters.map(pay => pay.txnid).join(',')
      const payload = { txn_id: txnIds }

      const result = yield Api.getPaymentStatus(payload)
      // arrange in descending order
      result.msg.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime())
      const pendingPayments = [...self.pendingPaymentsData]
      result.msg.forEach(pendingPayment => {
        const existingPendingPayment = pendingPayments.find(item => item.txnid === pendingPayment.txnid)
        if (!existingPendingPayment) pendingPayments.push(pendingPayment)
      })
      self.pendingPaymentsData = result.msg
      self.updateRemovedTransactions()

      self.lastTransaction = {
        ...self.lastTransaction,
        paymentStatus: self.paymentStatusInfo?.paymentStatus,
        txnid: self.paymentStatusInfo?.txnid,
      }

      // self.rootStore.UserStore.updateSelectedStateName(self.paymentStatusInfo?.userSelectedState)
      // self.isGettingPaymentStatus = false
      // if (['Success', 'Failed'].includes(self.paymentStatusInfo?.paymentStatus)) {
      //   self.clearGetPaymentStatusPolling()
      // }
    } catch (error) {
      self.isGettingPaymentStatus = false
      self.rootStore.showApiError({
        error,
        defaultError: 'fetchPaymentStatusFailed',
        sentryLogText: 'getPaymentStatus',
      })
    }
  }),

  updatePollingTimeLeft: function(activeIndex) {
    if (self.pollingTimeLeft >= 0) {
      self.pollingTimeLeft -= 1
      let paymentStatus = activeIndex === 'NA' ? self.paymentStatusInfo?.paymentStatus : self.pendingPaymentsData?.[activeIndex]?.paymentStatus
      if (paymentStatus === 'Pending' || paymentStatus === '') {
        if (self.pollingTimeLeft <= 0) {
          self.paymentStatusInfo.paymentStatus = 'Failed'
          if (activeIndex !== 'NA') self.pendingPaymentsData[activeIndex].paymentStatus = 'Failed'
          paymentStatus = 'Failed'

          self.clearPaymentState(false, false)
          self.clearGetPaymentStatusPolling()
        } else {
          self.paymentStatusInfo.paymentStatus = 'Pending'
          if (activeIndex !== 'NA') self.pendingPaymentsData[activeIndex].paymentStatus = 'Pending'
          paymentStatus = 'Pending'
        }

        if (self.pollingTimeLeft === 2)
          self.forceFailPayment(activeIndex !== 'NA' ? self.pendingPaymentsData[activeIndex]?.txnid : self.paymentStatusInfo.txnid, activeIndex)
      }

      if ((self.pollingTimeLeft % POLLING_INTERVAL === 0) && !(['Success', 'Failed'].includes(paymentStatus))) {
        if (activeIndex !== 'NA') self.getPaymentStatus()
        else if (self.paymentStatusInfo.txnid) self.getCurrentPaymentStatus(self.paymentStatusInfo.txnid)
      }
    } else {
      self.clearGetPaymentStatusPolling()
    }
  },

  startPaymentStatusPolling: function (time = null, activeIndex:any = 0) {
    if (activeIndex >= self.pendingPaymentsData.length) return

    clearInterval(self.pollingTimer)
    if (!self.nudgePolling) {
      // self.pollingTimeLeft = Date.now() + (self.createDate + 5 * 60) // MAX_POLLING_TIMER
      self.pollingTimeLeft = time === null ? MAX_POLLING_TIMER : time
      self.isPolling = true
    }

    self.pollingTimer = setInterval(() => {
      self.updatePollingTimeLeft(activeIndex)
    }, 1000)
  },

  clearGetPaymentStatusPolling: function () {
    self.isPolling = false
    clearInterval(self.pollingTimer)
  },

  getCurrentPaymentStatus: flow(function* (txnId: string) {
    try {
      const payload = { txn_id: txnId }
      const result = yield Api.getPaymentStatus(payload)
      self.paymentStatusInfo = { ...result.msg[0], error: false }
    } catch (error) {
      self.paymentStatusInfo = { ...self.paymentStatusInfo, error: true, paymentStatus: 'NA' }
      self.rootStore.showApiError({
        error,
        defaultError: 'fetchPaymentStatusFailed',
        sentryLogText: 'getPaymentStatus',
      })
    }
  }),

  forceFailPayment: flow(function* (txnId: string, activeIndex: any = 0) {
    try {
      const payload = { txn_id: txnId }
      const result = yield Api.forceFailPayment(payload)
      // if (activeIndex !== 'NA') self.pendingPaymentsData[activeIndex].paymentStatus = ''
      // self.paymentStatusInfo.paymentStatus = ''
      console.log(result.msg)
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'somethingWentWrong',
        sentryLogText: 'forceFailPayment'
      })
    }
  }),

  getWithdrawPaymentStatus: flow(function* (txnId: string) {
    try {
      const payload = { txn_id: txnId, type: 'withdraw' }
      const result = yield Api.getPaymentStatus(payload)
      return result.msg.paymentStatus
    } catch (error) {
      self.rootStore.showApiError({
        error,
        defaultError: 'fetchPaymentStatusFailed',
        sentryLogText: 'getPaymentStatus',
      })
    }
  }),

  getAddCashAmountSuggestions: flow(function* () {
    try {
      const result = yield Api.getAddCashAmountSuggestions()
      const { suggestions } = result?.msg || {}
      self.amountSuggestions = suggestions
    } catch (error) {
      Sentry.log(`Get payment status error: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      // no need to show error as we are getting default value form static config
    }
  }),

  deleteCard: flow(function* (paymentOptionId: string) {
    try {
      const payload = { payment_option_id: paymentOptionId }
      yield Api.deleteCard(payload)
      return true
    } catch (error) {
      self.rootStore.showApiError({ error, defaultError: 'deleteCardFailed', sentryLogText: 'deleteCard' })
      return false
    }
  }),
})

const cardActions = (self) => ({
  updateCardList: (cardList) => {
    self.cardList = cardList
  },

  updateCard: (data, selectedCard) => {
    const { cardList } = self
    cardList.forEach((card) => {
      const { cardNo } = card
      if (cardNo === selectedCard) {
        card.cvv = data
      } else {
        card.cvv = ''
      }
    })
  },

  addNewCard: (card) => {
    self.cardList = [...self.cardList, card]
  },
})

const upiActions = (self) => ({
  updateUPIList: (upiList) => {
    self.UpiList = upiList
  },

  searchUpi: (text) => {
    self.searchedUpiText = text
  },

  clearUpiSearch: () => {
    self.searchedUpiText = ''
  },
})

const walletActions = (self) => ({
  updateWalletList: (walletsList) => {
    self.walletsList = walletsList
  },
  searchWallet: (text) => {
    self.searchedWalletText = text
  },
  clearWalletSearch: () => {
    self.searchedWalletText = ''
  },
})

const bankActions = (self) => ({
  updateBankList: (bankList) => {
    self.lastBankUpdatedTimeStamp = +new Date()
    bankList = sortBy(bankList, (bank) => bank.label)
    self.bankList = bankList
  },
  updateLastUsed: (lastUsed) => {
    self.lastUsed = lastUsed
  },
  searchBank: (text) => {
    self.searchedBankText = text
  },
  clearBankSearch: () => {
    self.searchedBankText = ''
  },
})

const views = (self) => ({
  get searchedUpiList() {
    if (self.searchedText) {
      return self.UpiList.filter((upi) => {
        const bankName = upi.name.toLowerCase()
        return bankName.includes(self.searchedText.toLowerCase())
      })
    } else {
      return self.UpiList
    }
  },
  get searchedWalletList() {
    if (self.searchedWalletText) {
      return self.walletsList.filter((wallet) => {
        const bankName = wallet.name.toLowerCase()
        return bankName.includes(self.searchedWalletText.toLowerCase())
      })
    } else {
      return self.walletsList
    }
  },
  get searchedBankList() {
    if (self.searchedBankText) {
      return self.bankList.filter((bank) => {
        const bankName = bank.label.toLowerCase()
        return bankName.includes(self.searchedBankText.toLowerCase())
      })
    } else {
      return self.bankList
    }
  },
})
export const PaymentModel = types
  .model('PaymentStore', {
    removedTransactionIds: types.optional(types.array(types.string), [])
  })
  .extend(withRootStore)
  .actions(updateDataActions)
  .actions(paymentActions)
  .actions(cardActions)
  .actions(upiActions)
  .actions(walletActions)
  .actions(bankActions)
  .views(views)
  .volatile(() => ({
    amount: 0,
    minDepositForAppliedCode: 0,
    paymentUrl: '',
    newUPI: '',
    customerId: null,
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    paymentModes: Object.values(PaymentModes),
    selectedPaymentMethod: '',
    selectedNetBankingOption: { value: '', label: '', code: '' },
    paymentParameters: [], // { surl: '', furl: '', txnid: '' },
    pendingPaymentsData: [],
    isGettingPaymentStatus: true,
    selectedWallet: { name: '', code: '' },
    availableApps: null,
    lastTransaction: {},
    appliedDepositCode: null,
    amountSuggestions: null,
    paymentStatusInfo: defaultPaymentStatusInfo,
    cardIcons: [],
    orderInfo: {
      id: '',
      orderId: '',
      clientAuthToken: '',
      clientTokenExpiry: 0,
    },
    newCard: {
      cardNo: '',
      expiryDate: '',
      name: '',
      paymentOptionId: '',
      cvv: '',
    },
    cardList: [],
    UpiList: [],
    searchedUpiText: '',
    walletsList: [],
    searchedWalletText: '',
    bankList: [],
    lastUsed: null,
    searchedBankText: '',
    lastBankUpdatedTimeStamp: 0,
    isPolling: false,
    pollingTimer: '',
    pollingTimeLeft: 0,
    nudgePolling: false
    // activePollings: {}
  }))
