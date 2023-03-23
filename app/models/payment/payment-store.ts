import { flow, types } from 'mobx-state-tree'
import { sortBy } from 'lodash'

import { DIALOG_STATE, PaymentMethods, PaymentModes, SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { Sentry } from '@services'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

const MAX_POLLING_TIMER = 30 // seconds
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
    if (self.paymentParameters?.txnid !== txnid) {
      self.paymentParameters = { txnid, surl: '', furl: '' }
    }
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

  hidePaymentNudge: (value) => {
    self.showPaymentNudge = value
  },

  clearPaymentStatusScreenPolling: () => {
    self.paymentStatusScreenPolling = false
  },

  clearPaymentData: () => {
    self.paymentStatusInfo = defaultPaymentStatusInfo
  },
})

const paymentActions = (self) => ({
  getAddCashPayloads: () => {
    const paymentMethodPayloads = {
      'amount': self.amount,
      'code': self.appliedDepositCode,
      'gateway_code': self.selectedPaymentMode,
      'payment_method': self.selectedPaymentMethod,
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
      if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
        if (self.selectedPaymentMethod === PaymentMethods.CARD) {
          self.paymentParameters = { ...msg.paymentParams, ccvv: self.newCard.cvv }
        } else {
          self.paymentParameters = msg.paymentParams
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
      console.log('paymnetgateway paymentStore', msg)
      const { paymentModes, bankStore, cardList, UpiList, walletList, cardIconList } = msg
      console.log(msg)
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

  getPaymentStatus: flow(function* () {
    try {
      self.isGettingPaymentStatus = true
      self.paymentStatusInfo.paymentStatus = ''
      const payload = { txn_id: self.paymentParameters.txnid }
      const result = yield Api.getPaymentStatus(payload)
      // self.pollingCount = self.pollingCount + 1
      result.msg.rcb = result.msg.rcb + ''
      self.paymentStatusInfo = result.msg
      self.lastTransaction = {
        ...self.lastTransaction,
        paymentStatus: self.paymentStatusInfo?.paymentStatus,
        txnid: self.paymentStatusInfo?.txnid,
      }
      self.rootStore.UserStore.updateSelectedStateName(result.msg?.userSelectedState)
      self.isGettingPaymentStatus = false
      // self.showPaymentNudge = true
      if (['Success', 'Failed'].includes(self.paymentStatusInfo.paymentStatus)) {
        console.log('--on Succes and failed inside getPaymentStatus paymentStore--')
        self.clearGetPaymentStatusPolling() // clear polling for success or failed payment status
      }
      console.log('---paymetnStatus getPyamentStatus paymentStore---: ' + self.paymentStatusInfo.paymentStatus)
    } catch (error) {
      self.showPaymentNudge = false
      self.isGettingPaymentStatus = false
      self.rootStore.showApiError({
        error,
        defaultError: 'fetchPaymentStatusFailed',
        sentryLogText: 'getPaymentStatus',
      })
    }
  }),

  updatePollingTimeLeft: function() {

    self.pollingTimeLeft -= 1
    console.log('---updating polling time left')
    if (self.pollingTimeLeft <= 0) {
      // set payment status to failed if polling timeout
      console.log('--pollingtime 0')
      self.paymentStatusInfo.paymentStatus = 'Failed'
      self.clearPaymentState(false, false)
      self.clearGetPaymentStatusPolling()
    }

    if ((self.pollingTimeLeft % POLLING_INTERVAL === 0) && !(['Success', 'Failed'].includes(self.paymentStatusInfo.paymentStatus))) {
      console.log('---getPaymentStatus moduli 0 case--')
      self.getPaymentStatus()
      // self.clearGetPaymentStatusPolling()
    }
  },

  startPaymentStatusPolling: function () {
    // initialise polling timer
    self.pollingTimeLeft = MAX_POLLING_TIMER
    self.isPolling = true
    // self.showPaymentNudge = true
    // if timer expires failed status reset via this
    self.paymentStatusInfo.paymentStatus = ''
    console.log('--startPaymentStatusPolling--')
    self.pollingTimer = setInterval(() => {
      self.updatePollingTimeLeft()
    }, 1000)
  },

  clearGetPaymentStatusPolling: function () {
    // reset polling states
    self.isPolling = false
    // clearInterval(self.pollingTimer)
    console.log('--clearGetPaymentStatusPolling---', self.pollingTimeLeft)
    if (self.pollingTimer) {
      console.log('---ckleaGetPolling--clearInterval case--')
      clearInterval(self.pollingTimer)
    }

  },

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
  .model('PaymentStore')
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
    paymentParameters: { surl: '', furl: '', txnid: '' },
    isGettingPaymentStatus: true,
    selectedWallet: { name: '', code: '' },
    availableApps: null,
    lastTransaction: {},
    showPaymentNudge: false,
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
    paymentStatusScreenPolling: true
  }))
