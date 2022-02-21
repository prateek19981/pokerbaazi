import { flow, types } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { CardStore, NetBankingStore, UPIStore, card, Wallets } from './payment-method-store'
import { DIALOG_STATE, PaymentMethods, PaymentModes, SnackbarDuration, SnackbarStatus, SNACKBAR_STATUS, ToasterPriority } from '@constants'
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
  bonusStatus: types.maybeNull(types.string),
  releaseDocument: types.maybeNull(types.string),
  aadharDigilockerUrl: types.maybeNull(types.string),
  releaseMessage: types.maybeNull(types.string),
  userSelectedState: types.maybeNull(types.string),
  digiLockerUrlError: types.maybeNull(types.string),
})

const JuspayOrderInfo = types.model('', {
  id: types.string,
  orderId: types.string,
  clientAuthToken: types.string,
  clientTokenExpiry: types.number,
})

const cardIconItem = types.model('CardIconItem', {
  name: types.string,
  code: types.string,
  logo: types.string,
})

export const PaymentModel = types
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
      walletStore: Wallets,
    }),
    selectedPaymentMethod: types.enumeration<PaymentMethods>(
      'PaymentMethods',
      Object.values(PaymentMethods),
    ),
    paymentStatusInfo: PaymentStatusInfo,
    amount: types.number,
    minDepositForAppliedCode: types.number,
    newCard: card,
    paymentUrl: types.string,
    newUPI: types.string,
    juspayCustomerId: types.maybeNull(types.string),
    juspayOrderInfo: JuspayOrderInfo,
    cardIcons: types.array(cardIconItem),
  }).extend(withRootStore)
  .volatile(() => ({
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    selectedNetBankingOption: { value: '', label: '', code: '' },
    paymentParameters: { surl: '', furl: '', txnid: '' },
    isGettingPaymentStatus: true,
    selectedWallet: { name: '', code: '' },
    paymentStatusRetryCount: 0,
    availableApps: null,
    lastTransaction: {},
    appliedDepositCode: null,
    amountSuggestions: null,
  }))
  .actions((self) => {

    const setGatewayLoadingStatus = (status: boolean) => {
      self.isPaymentGatewayLoading = status
    }

    const updateAvailableApps = (apps = []) => {
      self.availableApps = apps
      setGatewayLoadingStatus(false)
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

    const updateSelectedPaymentMethod = (selectedPaymentMethod) => {
      self.selectedPaymentMethod = selectedPaymentMethod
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

    const updatePaymentUrl = (url: string) => {
      self.paymentUrl = url
    }

    const updateJuspayOrderInfo = (info) => {
      self.juspayOrderInfo = info
    }

    const updateTransactionId = (txnid) => {
      self.paymentParameters = { txnid, surl: '', furl: '' }
    }

    const getAddCashPayloads = () => {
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
        const { msg } = yield Api.postAddCash(payload)
        if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
          if (self.selectedPaymentMethod === PaymentMethods.CARD) {
            self.paymentParameters = { ...msg.paymentParams, ccvv: self.newCard.cvv }
          } else {
            self.paymentParameters = msg.paymentParams
          }
          updatePaymentUrl(msg.paymentUrl)
        } else {
          updateJuspayOrderInfo(msg)
        }
        return self.juspayOrderInfo
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'depositCashFailed', sentryLogText: 'postAddCash' })
        return self.juspayOrderInfo
      }
    })

    const getPaymentStoreData = flow(function* (screenId: string) {
      setGatewayLoadingStatus(true)
      try {
        const response = yield Api.getPaymentGateway()
        const { msg } = response
        const { paymentModes, bankStore, cardList, UPIList, walletList, cardIconList } = msg
        self.paymentModes = paymentModes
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
        self.rootStore.showApiError({
          error,
          defaultError: 'getPaymentStoreDataFailed',
          sentryLogText: 'getPaymentGateway',
        })
        return ''
      }
    })

    const validateDepositAmount = flow(function* (screenId: string) {
      const payload = { 'amount': self.amount, 'deposit_code': self.appliedDepositCode }
      self.isValidateDepositAmountLoading = true
      try {
        const { msg } = yield Api.validateDepositAmount(payload)
        self.juspayCustomerId = msg.juspayCustomerId
        self.isValidateDepositAmountLoading = false
        return true
      } catch (error) {
        self.isValidateDepositAmountLoading = false
        const dynamicValues = {}
        if (error.code === 422028) {
          const amount = error.message.split(':')[1]
          dynamicValues['AMOUNT'] = amount || 25
        } else if (error.code === 422104) {
          const state = error.message
          dynamicValues['STATE_NAME'] = state
        } else if (error.code === 422029) {
          self.rootStore.ToasterStore.showDialog({
            id: screenId,
            status: DIALOG_STATE.FAILURE,
            message: 'accountApi.sameTicket',
            dynamicValues: { message: { 'SAME_TICKET_MESSAGE': `${error.message}` } }
          })
          return false
        }
        self.rootStore.showApiError({
          error,
          dynamicValues,
          defaultError: 'validateDepositAmountFailed',
          sentryLogText: 'validateDepositAmount',
        })
        return false
      }
    })

    const clearPaymentState = (isDetailsSubmitted = false, isAborted = false) => {
      self.lastTransaction = {
        timestamp: +new Date(),
        appliedDepositCode: self.appliedDepositCode,
        amount: self.amount,
        selectedPaymentMethod: self.selectedPaymentMethod,
        paymentStatus: !isDetailsSubmitted && !isAborted ? 'failed' : '',
        minDepositForAppliedCode: self.minDepositForAppliedCode,
      }
      updatePaymentUrl('')
      updateSelectedNetBankingOption({ value: '', label: '' })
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
        result.msg.rcb = result.msg.rcb + ''
        self.paymentStatusInfo = result.msg
        self.lastTransaction = {
          ...self.lastTransaction,
          paymentStatus: self.paymentStatusInfo?.paymentStatus,
        }
        self.rootStore.UserStore.updateSelectedStateName(result.msg?.userSelectedState)
        self.isGettingPaymentStatus = false
      } catch (error) {
        self.isGettingPaymentStatus = false
        self.rootStore.showApiError({
          error,
          defaultError: 'fetchPaymentStatusFailed',
          sentryLogText: 'getPaymentStatus',
        })
      }
    })

    const getWithdrawPaymentStatus = flow(function* (screenId: string, txnId) {
      try {
        const payload = [{ key: 'txn_id', value: txnId }, { key: 'type', value: 'withdraw' }]
        const result = yield Api.getPaymentStatus(payload)
        return result.msg.paymentStatus
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'fetchPaymentStatusFailed',
          sentryLogText: 'getPaymentStatus',
        })
      }
    })

    const getAddCashAmountSuggestions = flow(function* (screenId: string) {
      try {
        const result = yield Api.getAddCashAmountSuggestions()
        const { suggestions } = result?.msg || {}
        self.amountSuggestions = suggestions
      } catch (error) {
        Sentry.log(`Get payment status error: ${{ id: screenId, status: SNACKBAR_STATUS.ERROR }}`)
        // no need to show error as we are getting default value form static config
      }
    })

    const fetchPaymentStatus = flow(function* (screenId: string) {
      self.paymentStatusRetryCount = 0
      self.isGettingPaymentStatus = true
      yield getPaymentStatus(screenId)
    })

    const preFetchPaymentStatus = () => {
      self.paymentStatusInfo.paymentStatus = ''
      self.isGettingPaymentStatus = true
    }

    const deleteCard = flow(function* (screenId: string, paymentOptionId) {
      try {
        const payload = { payment_option_id: paymentOptionId }
        yield Api.deleteCard(payload)
        return true
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'deleteCardFailed', sentryLogText: 'deleteCard' })
        return false
      }
    })

    return {
      updateDepositAmount,
      updateAppliedDepositCode,
      updateSelectedPaymentMethod,
      addNewCard,
      getPaymentStoreData,
      validateDepositAmount,
      depositCash,
      updatePaymentUrl,
      getPaymentStatus,
      updateSelectedNetBankingOption,
      clearPaymentState,
      addNewUpi,
      updateSelectedWallet,
      fetchPaymentStatus,
      preFetchPaymentStatus,
      updateTransactionId,
      updateAvailableApps,
      clearLastTransaction,
      getAddCashAmountSuggestions,
      getWithdrawPaymentStatus,
      deleteCard,
    }
  })

export type PaymentStoreType = typeof PaymentModel.Type;
