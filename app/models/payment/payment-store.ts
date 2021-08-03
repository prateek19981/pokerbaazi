import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { CardStore, NetBankingStore, UPIStore, card, Wallets } from './payment-method-store'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'
import { withRootStore } from '../../models/extensions/with-root-store'

const PaymentStatusInfo = types.model('PaymentStatusInfo', {
  amount: types.string,
  createdDate: types.string,
  depositCode: types.maybeNull(types.string),
  paymentStatus: types.string,
  txnid: types.string,
  updatedDate: types.string,
  tickets: types.array(types.string),
  rcb: types.maybeNull(types.string),
  totalAmount: types.maybeNull(types.number),
  depositCodeDesc: types.maybeNull(types.string),
})

const JuspayOrderInfo = types.model('', {
  id: types.string,
  orderId: types.string,
  clientAuthToken: types.string,
  clientTokenExpiry: types.number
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
  WALLET = 'wallet',
  NONE = 'none',
}

const cardIconItem = types.model('CardIconItem', {
  name: types.string,
  code: types.string,
  logo: types.string
})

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
      walletStore: Wallets
    }),
    selectedPaymentMethod: types.enumeration<PaymentMethods>(
      'PaymentMethods',
      Object.values(PaymentMethods),
    ),
    paymentStatusInfo: PaymentStatusInfo,
    selectedPaymentMethodId: types.string,
    amount: types.number,
    minDepositForAppliedCode: types.number,
    newCard: card,
    selectedCardCvv: types.string,
    paymentUrl: types.string,
    newUPI: types.string,
    juspayCustomerId: types.maybeNull(types.string),
    juspayOrderInfo: JuspayOrderInfo,
    cardIcons: types.array(cardIconItem)
  }).extend(withRootStore)
  .volatile(() => ({
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    isDepositValid: false,
    isDepositingCash: false,
    isHyperSdkInitiating: false,
    isHyperSdkInitiateFailed: false,
    isNewCardAdded: false,
    selectedNetBankingOption: { value: '', label: '', code: '' },
    paymentParameters: { surl: '', furl: '', txnid: '' },
    isGettingPaymentStatus: true,
    isNewUpiAdded: false,
    selectedWallet: { name: '', code: '' },
    selectedUpi: '',
    paymentStatusRetryCount: 0,
    selectedCardDetail: {},
    saveCard: true,
    availableApps: null,
    lastTransaction: {},
    appliedDepositCode: null,
    amountSuggestions: [{ "amount": 1000 }, { "amount": 3000 }, { "amount": 5000 }],
    bannedStates: ''
  }))
  .actions((self) => {

    const setGatewayLoadingStatus = (status: boolean) => {
      self.isPaymentGatewayLoading = status
    }

    const updateAvailableApps = (apps = []) => {
      self.availableApps = apps
      setGatewayLoadingStatus(false)
    }

    const setSaveCard = (status: boolean) => {
      self.saveCard = status
    }

    const updateIsDepositValid = (value) => {
      self.isDepositValid = value
    }

    const updateSelectedCardCVV = (cvv) => {
      self.selectedCardCvv = cvv
    }

    const updateDepositAmount = (amount) => {
      self.amount = amount
    }

    const updateAppliedDepositCode = (depositCode = '', minDeposit = 0) => {
      self.appliedDepositCode = depositCode
      self.minDepositForAppliedCode = minDeposit
    }

    const updateSelectedPaymentMode = (selectedPaymentMode) => {
      self.selectedPaymentMode = selectedPaymentMode
    }

    const updateSelectedNetBankingOption = (value) => {
      self.selectedNetBankingOption = value
    }

    const updateSelectedWallet = (value) => {
      self.selectedWallet = value
    }

    const updateSelectedUpi = (value) => {
      self.selectedUpi = value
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

    const updateWalletList = (walletList) => {
      self.paymentMethods.walletStore.updateWalletsList(walletList)
    }

    const updatepaymentMethods = ({ bankStore, cardList, UPIList, walletList, cardIconList }) => {
      updateCardStore(cardList)
      updateNetBankingStore(bankStore)
      updateUPIStore(UPIList)
      updateWalletList(walletList)
      self.cardIcons = cardIconList
    }

    const addNewCard = (card) => {
      self.newCard = card
    }

    const addNewUpi = (vpa: string) => {
      self.newUPI = vpa
    }

    const updateNewUpiStatus = (status: boolean) => {
      self.isNewUpiAdded = status
    }

    const updatePaymentUrl = (url: string) => {
      self.paymentUrl = url
    }

    const updateNewCardStatus = (status: boolean) => {
      self.isNewCardAdded = status
    }

    const showDialog = (screenId: string, status, header?: string, message?: string, dynamicValues = {}) => {
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message }, dynamicValues)
    }

    const showInvalidCvvSnackbar = (screenId: string) => {
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
    }

    const updateJuspayOrderInfo = (info) => {
      self.juspayOrderInfo = info
    }

    const updateSelectedCardDetail = (card) => {
      self.selectedCardDetail = card
    }

    const updateTransactionId = (txnid) => {
      self.paymentParameters = { txnid, surl: '', furl: '' }
    }

    const getOfferCardError = (errorMessage) => {
      switch (errorMessage) {
        case 'Code already redeemed':
          return 'accountApi.addCashAlreadyRedeemedCode'
        case 'You already have ticket to the tournament(s) associated with this code':
          return 'accountApi.tournamentTicketAlreadyRedeemedCode'
        case 'Code is valid for a new registrations only':
        case 'Code can be redeemed only on first transaction':
          return 'accountApi.newUserCodeFailed'
        case 'Code is valid for a specific partner only':
          return 'accountApi.addCashSpecificOfferCode'
        case 'Code Expired':
          return 'accountApi.addCashExpiryOfferCode'
        case 'Promo not yet started':
          return 'accountApi.addCashOfferCodeNotStarted'
        case 'Deposit code already used maximum allowed times':
          return 'accountApi.addCashOfferCodeMaximumUsed'
        default: return 'accountApi.addCashInvalidOfferCode'
      }
    }

    const getErrorMessage = (errorCode, errorMessage) => {
      switch (errorCode) {
        case 422007: return 'accountApi.addCashTransactionAmountLimitExceeded'
        case 422008: return 'accountApi.addCashDailyTransactionLimitExceeded'
        case 422009: return 'accountApi.addCashDailyCountLimitExceeded'
        case 422010: return 'accountApi.addCashWeeklyTransactionLimitExceeded'
        case 422011: return 'accountApi.addCashWeeklyCountLimitExceeded'
        case 422012: return 'accountApi.addCashMonthlyTransactionLimitExceeded'
        case 422013: return 'accountApi.addCashMonthlyCountLimitExceeded'
        case 422029: return getOfferCardError(errorMessage)
        default: return 'accountApi.validateDepositAmountFailed'
      }
    }

    const getAddCashPayloads = () => {
      const paymentMethodPayloads = {
        'amount': self.amount,
        'code': self.appliedDepositCode,
        'gateway_code': self.selectedPaymentMode,
        'payment_method': self.selectedPaymentMethod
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
    }

    const depositCash = flow(function* (screenId: string) {
      try {
        let payload: {}
        if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
          payload = getAddCashPayloads()
        } else {
          payload = {
            'amount': self.amount,
            'code': self.appliedDepositCode,
            'gateway_code': self.selectedPaymentMode,
          }
          if (self.selectedPaymentMethod === PaymentMethods.UPI) {
            payload['vpa'] = self.newUPI
          }
        }
        self.isDepositingCash = true
        const { msg } = yield Api.postAddCash(payload)
        if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
          if (self.selectedPaymentMethod === PaymentMethods.CARD) {
            self.paymentParameters = { ...msg.paymentParams, ccvv: self.newCard.cvv }
          } else {
            self.paymentParameters = msg.paymentParams
          }
          // ccvv: self.selectedCardCvv
          updatePaymentUrl(msg.paymentUrl)
        } else {
          updateJuspayOrderInfo(msg)
        }
        self.isDepositingCash = self.selectedPaymentMode === PaymentModes.JUSPAY
        return self.juspayOrderInfo
      } catch (error) {
        Sentry.log(`Deposit cash error: ${{ id: screenId, status: SNACKBAR_STATUS.ERROR }}`)
        self.isDepositingCash = false
        if (error.code === 422099) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCardsDetails' })
        } else if (error.code === 422039) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidPaymentMethod' })
        } else if (error.code === 422038) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidPaymentGateway' })
        } else if (error.code === 422099) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCardDetails' })
        } else if (error.code === 422041) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidVPA' })
        } else if (error.code === 422062) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.failedToSavePaymentDetails' })
        } else if (error.code === 422044) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidExpiryYear' })
        } else if (error.code === 422060) {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.failedToCreateOrder' })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.depositCashFailed' })
        }
        return self.juspayOrderInfo
      }
    })

    const getPaymentStoreData = flow(function* (screenId: string) {
      setGatewayLoadingStatus(true)
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
      try {
        const response = yield Api.getPaymentGateway()
        const { msg } = response
        const { paymentModes, bankStore, cardList, UPIList, walletList, cardIconList } = msg
        updatePaymentModes(paymentModes)
        if (paymentModes.includes(PaymentModes.JUSPAY)) {
          updateSelectedPaymentMode(PaymentModes.JUSPAY)
        } else if (paymentModes.includes(PaymentModes.PAYU)) {
          updateSelectedPaymentMode(PaymentModes.PAYU)
        }
        updatepaymentMethods({ bankStore, cardList, UPIList, walletList, cardIconList })
        if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
          setGatewayLoadingStatus(false)
        }
        return self.selectedPaymentMode
      } catch (error) {
        setGatewayLoadingStatus(false)
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.getPaymentStoreDataFailed' }
        Sentry.log(`Get payment store data error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
        return ''
      }
    })

    const validateDepositAmount = flow(function* (screenId: string) {
      const payload = { 'amount': self.amount, 'deposit_code': self.appliedDepositCode }
      self.isValidateDepositAmountLoading = true
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.PENDING, error: '' })
      try {
        const { msg } = yield Api.validateDepositAmount(payload)
        self.juspayCustomerId = msg.juspayCustomerId
        updateIsDepositValid(true)
        self.isValidateDepositAmountLoading = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.DONE, error: '' })
      } catch (error) {
        Sentry.log(`Validate deposit amount error: ${{ id: screenId, status: SNACKBAR_STATUS.ERROR }}`)
        updateIsDepositValid(false)
        self.isValidateDepositAmountLoading = false
        if (error.code === 422028) {
          const amount = error.message.split(':')[1]
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.addCashMinimumDepositValidation'
          }, { 'AMOUNT': amount || 25 })
        } else if (error.code === 422104) {
          const state = error.message
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.FAILURE,
            error: 'accountApi.belongToBannedState'
          }, { 'STATE_NAME': state })
        } else {
          const errorMessage = getErrorMessage(error.code, error.message)
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: errorMessage
          })
        }
      }
    })

    const clearPaymentState = (isDetailsSubmitted = false, isAborted = false) => {
      self.lastTransaction = {
        timestamp: +new Date(),
        appliedDepositCode: self.appliedDepositCode,
        amount: self.amount,
        selectedPaymentMethod: self.selectedPaymentMethod,
        paymentStatus: !isDetailsSubmitted && !isAborted ? 'failed' : '',
        minDepositForAppliedCode: self.minDepositForAppliedCode
      }
      updatePaymentUrl('')
      updateSelectedNetBankingOption({ value: '', label: '' })
      self.isNewUpiAdded = false
      self.isNewCardAdded = false
      self.selectedWallet = { name: '', code: '' }
      self.juspayOrderInfo.clientTokenExpiry = 0
      if (isDetailsSubmitted) {
        updateAppliedDepositCode('')
      }
    }

    const clearLastTransaction = () => {
      self.lastTransaction = {}
    }

    const getPaymentStatus = flow(function* (screenId: string) {
      try {
        self.paymentStatusRetryCount += 1
        self.isGettingPaymentStatus = true
        const payload = [{ key: 'txn_id', value: self.paymentParameters.txnid }]
        const result = yield Api.getPaymentStatus(payload)
        result.msg.rcb = result.msg.rcb + ""
        self.paymentStatusInfo = result.msg
        self.lastTransaction = {
          ...self.lastTransaction,
          paymentStatus: self.paymentStatusInfo?.paymentStatus
        }
        self.isGettingPaymentStatus = false
      } catch (error) {
        Sentry.log(`Get payment status error: ${{ id: screenId, status: SNACKBAR_STATUS.ERROR }}`)
        self.isGettingPaymentStatus = false
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.fetchPaymentStatusFailed' })
      }
    })

    const getAddCashAmountSuggestions = flow(function* (screenId: string) {
      try {
        const result = yield Api.getAddCashAmountSuggestions()
        const { suggestions } = result?.msg?.response?.data || {}
        self.amountSuggestions = suggestions
      } catch (e) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.fetchAddCashAmountSuggestionsFailed' })
      }
    })

    const setError = (screenId: string, error: string, dynamicValues = {}) => {
      self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error }, dynamicValues)
    }

    const updateMessage = (data) => {
      return data
    }
    const getBannedStates = flow(function* (screenId: string) {
      try {
        const result = yield Api.getBannedStates()
        const { banned_states: bannedStates = [] } = result?.msg?.response?.data || {}
        let states = (bannedStates || []).map((item) => (item.name))
        const length = states.length
        if (states.length > 1) {
          states[length - 2] = states[length - 2] + ' or ' + states[length - 1]
          states.pop()
        }
        states = states.join(", ")
        self.bannedStates = states
      } catch (e) {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.fetchAddCashAmountSuggestionsFailed' })
      }
    })

    const fetchPaymentStatus = flow(function* (screenId: string) {
      self.paymentStatusRetryCount = 0
      self.isGettingPaymentStatus = true
      yield getPaymentStatus(screenId)
    })

    const setPaymentStatusLoader = (status: boolean) => {
      self.isGettingPaymentStatus = status
    }

    const preFetchPaymentStatus = () => {
      self.paymentStatusInfo.paymentStatus = ''
      self.isGettingPaymentStatus = true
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
      getPaymentStoreData,
      validateDepositAmount,
      updateIsDepositValid,
      updateNewCardStatus,
      depositCash,
      updatePaymentUrl,
      getPaymentStatus,
      updateSelectedNetBankingOption,
      clearPaymentState,
      addNewUpi,
      updateNewUpiStatus,
      showInvalidCvvSnackbar,
      updateSelectedWallet,
      updateSelectedUpi,
      setError,
      updateMessage,
      fetchPaymentStatus,
      setPaymentStatusLoader,
      preFetchPaymentStatus,
      updateSelectedCardDetail,
      updateTransactionId,
      setSaveCard,
      updateAvailableApps,
      clearLastTransaction,
      getAddCashAmountSuggestions,
      getBannedStates
    }
  })

export default PaymentStore
