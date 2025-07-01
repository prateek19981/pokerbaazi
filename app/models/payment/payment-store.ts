import { flow, types } from 'mobx-state-tree'

import { AicPackageType, DIALOG_STATE, PaymentMethods, PaymentMethodSections, PaymentModes, PaymentStatus, SNACKBAR_STATUS, ToasterPriority, TransactionSuccessRate, UserActions } from '@constants'
import { Api, ERROR_CODES, ValidateDepositAmountResponse, Logger } from '@services'
import { trackEventCleverTap, TRACK_EVENTS, Storage, BannedType } from '@utils'
import { translate } from '@translate'

import { withRootStore } from '../../models/extensions/with-root-store'

const defaultPaymentStatusInfo = {
  amount: '',
  createdDate: '',
  depositCode: '',
  status: '',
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
  membershipDetails: {
    membershipId: 0,
    membershipName: '',
    membershipValidTill: '',
    status: '',
    type: ''
  }
}

const cardActions = (self: ObjectType): ObjectType => ({

  addNewCard: (card) => {
    self.savedCardsList = [...self.savedCardsList, card]
  }

})

const upiActions = self => ({
  updateUpiList: (upiList) => {
    self.upiList = upiList || []
  },

  searchUpi: (text) => {
    self.searchedUpiText = text
  },

  clearUpiSearch: () => {
    self.searchedUpiText = ''
  }
})

const walletActions = self => ({

  searchWallet: (text) => {
    self.searchedWalletText = text
  },
  clearWalletSearch: () => {
    self.searchedWalletText = ''
  }
})

const bankActions = self => ({

  searchBank: (text) => {
    self.searchedBankText = text
  },
  clearBankSearch: () => {
    self.searchedBankText = ''
  }
})

const updateDataActions = (self) => ({
  setGatewayLoadingStatus: (isPaymentGatewayLoading: boolean) => {
    if (self.isPaymentGatewayLoading !== isPaymentGatewayLoading) {
      self.isPaymentGatewayLoading = isPaymentGatewayLoading
    }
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

  updateTransactionId: (txnId) => {
    if (self.paymentParameters?.txnId !== txnId) {
      self.paymentParameters = { txnId, surl: '', furl: '' }
    }
  },

  updateRedirectionParams: (redirectionParams: any) => {
    if (self.redirectionParams !== redirectionParams) {
      self.redirectionParams = redirectionParams
    }
  },

  clearPaymentState: (isDetailsSubmitted = false) => {
    self.paymentUrl = ''
    self.updateSelectedNetBankingOption({ value: '', label: '' })
    self.selectedWallet = { name: '', code: '' }
    self.orderInfo = { ...self.orderInfo, clientTokenExpiry: 0 }
    if (isDetailsSubmitted) {
      self.updateAppliedDepositCode('')
    }
  },

  clearPaymentData: () => {
    self.paymentStatusInfo = defaultPaymentStatusInfo
    self.paymentParameters = { surl: '', furl: '', txnId: '' }
  },

  setSelectedAicPackage: (value: AicPackageType) => {
    self.selectedAicPackage = value
  },

  setIsAicMembershipAdded: (value: boolean) => {
    self.isAicMembershipAdded = value
  },

  setMembershipAmount: (value: number) => {
    self.aicMembershipAmount = value
  },

  setUseWalletBalanceForAic: (value: boolean) => {
    self.useWalletBalanceForAic = value
  },

  updatedAicMembershipData: (selectedPackage, isAicMembershipAdded = false) => {
    self.selectedAicPackage = selectedPackage || {}
    self.isAicMembershipAdded = isAicMembershipAdded
  }

})

const paymentActions = (self) => ({
  getAddCashPayloads: () => {
    const paymentMethodPayloads: any = {
      amount: self.amount,
      code: self.appliedDepositCode,
      gateway_code: self.selectedPaymentMode,
      payment_method: self.selectedPaymentMethod
    }
    switch (self.selectedPaymentMethod) {
      case 'card': {
        const [expiryMonth, expiryYear] = self.newCard.expiryDate.split('/')
        paymentMethodPayloads.card_number = self.newCard.cardNo
        paymentMethodPayloads.name = self.newCard.name
        paymentMethodPayloads.expiry_month = expiryMonth
        paymentMethodPayloads.expiry_year = expiryYear
        break
      }
      case 'netbanking': {
        paymentMethodPayloads.nb_code = self.selectedNetBankingOption.code
        break
      }
      case 'upi': {
        paymentMethodPayloads.vpa = self.newUPI
        break
      }
      case 'wallet': {
        paymentMethodPayloads.wallet_code = self.selectedWallet.code
        break
      }
    }
    return paymentMethodPayloads
  },

  depositCash: flow(function *(paymentMode: string, userLocationRequired: boolean = false) {
    try {
      let payload: any
      if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
        payload = self.getAddCashPayloads()
      } else {
        payload = { amount: self.amount, code: self.appliedDepositCode, gateway_code: self.selectedPaymentMode }
        if (self.selectedPaymentMethod === PaymentMethods.UPI) {
          payload.vpa = self.newUPI
        }
      }

      const locationCheckPayload = yield self.rootStore.AuthStore.getLocationCheckPayloads(userLocationRequired)
      if (locationCheckPayload?.locationPermissionBlocked) {
        return self.orderInfo
      }
      payload = { ...payload, ...locationCheckPayload }

      if (self.aicMembershipDepositAmount) {
        payload.amount = payload.amount + self.aicMembershipDepositAmount
        payload.membership_id = self.selectedAicPackage?.packageId
      }
      payload.payment_mode = paymentMode
      const { msg } = yield Api.postAddCashV2(payload)
      if (self.selectedPaymentMode === PaymentModes.PAYU) {
        if (self.selectedPaymentMethod === PaymentMethods.CARD) {
          self.paymentParameters = { ...msg.paymentParams, ccvv: self.newCard.cvv, txnId: msg.paymentParams.txnid }
        } else {
          self.paymentParameters = { ...msg.paymentParams, txnId: msg.paymentParams.txnid }
        }
        self.paymentUrl = msg.paymentUrl
        self.rootStore.CashierStore.updateDepositTransactionIds([msg.paymentParams.txnid])

      } else {
        self.orderInfo = msg
        self.rootStore.CashierStore.updateDepositTransactionIds([msg.txnId])

      }
      self.orderInfo.txnId && self.updateTransactionId(self.orderInfo?.txnId)
      return self.orderInfo
    } catch (error) {
      if (error?.code === 422110 || error?.code === 422111) {
        // 422110: Partial Banned(Without KYC/Pre-KYC)
        // 422111: Hard Banned

        if (!userLocationRequired) return { 'user_location_required': true }

        const bannedType = error?.code === 422110 ? BannedType.PARTIAL : BannedType.HARD
        self.rootStore.AuthStore.setUserBannedType(bannedType)
      }
      self.rootStore.onApiError({ error, defaultError: 'depositCashFailed', sentryLogText: 'postAddCash' })
      return self.orderInfo
    }
  }),

  getPaymentStoreData: flow(function *() {
    self.setGatewayLoadingStatus(true)
    try {
      const response = yield Api.getPaymentGateway()
      const { msg } = response
      const { paymentModes, walletsList, cardsList, bankList, savedCardsList, customerId, upiList: apiUpiList } = msg

      const sortedBanklist = bankList.sort((a, b) => {
        const nameA = a?.name?.toUpperCase()
        const nameB = b?.name?.toUpperCase()
        return (nameA < nameB) ? -1 : (nameA > nameB) ? 1 : 0
      })

      self.paymentModes = paymentModes
      self.cardsList = cardsList
      self.walletsList = walletsList
      self.bankList = sortedBanklist
      self.savedCardsList = savedCardsList
      self.customerId = customerId

      if (paymentModes.includes(PaymentModes.JUSPAY)) {
        self.updateSelectedPaymentMode(PaymentModes.JUSPAY)
      } else if (paymentModes.includes(PaymentModes.PAYU)) {
        self.updateSelectedPaymentMode(PaymentModes.PAYU)
      } else if (paymentModes.includes(PaymentModes.RAZORPAY)) {
        self.updateSelectedPaymentMode(PaymentModes.RAZORPAY)
      }

      if (self.selectedPaymentMode !== PaymentModes.JUSPAY) {
        self.setGatewayLoadingStatus(false)
      }
      return { paymentMode: self.selectedPaymentMode, customerId, apiUpiList: apiUpiList || [] }
    } catch (error) {
      self.setGatewayLoadingStatus(false)
      self.rootStore.onApiError({ error, defaultError: 'getPaymentStoreDataFailed', sentryLogText: 'getPaymentGateway' })
      return ''
    }
  }),

  validateDepositAmount: flow(function *() {
    const payloadForAic = {
      membership_id: self.selectedAicPackage?.packageId
    }
    const payload = { amount: (self.amount || 0) + (self.aicMembershipDepositAmount || 0), deposit_code: self.appliedDepositCode, ...(self.isAicMembershipAdded && payloadForAic) }

    self.isValidateDepositAmountLoading = true
    let isValidDepositAmount = false
    try {
      const { msg }: { msg: ValidateDepositAmountResponse } = yield Api.validateDepositAmount(payload)
      self.gatewayFees = msg.gatewayFees
      self.customerId = msg.customerId

      self.gstApplicableOnDeposit = msg.gstApplicableOnDeposit || false
      self.amountToBeCredited = msg.amountToBeCredited || 0
      self.gst = msg.gst || {}

      self.isValidateDepositAmountLoading = false
      isValidDepositAmount = true
      return true
    } catch (error) {
      self.isValidateDepositAmountLoading = false
      const dynamicValues = {}
      const errorText = self.rootStore.AppStaticConfigStore.getErrorText(error)
      switch (error?.code) {
        case ERROR_CODES.DEPOSIT_CODE_INVALID: {
          error?.message.includes('Pre-KYC') && trackEventCleverTap(TRACK_EVENTS.PRE_KYC_LIMIT_EXCEEDED_POPUP, self.rootStore.AuthStore)
          self.rootStore.ToasterStore.showDialog(
            {
              status: DIALOG_STATE.FAILURE,
              message: error.message.includes('already') ? translate('accountApi.alreadyHaveTournamentTicket') : errorText
            },
            { translate: false, priority: ToasterPriority.HIGH }
          )
          return false
        }
        case ERROR_CODES.DEPOSIT_AMOUNT_INVALID:{
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: errorText
          }, { translate: false, priority: ToasterPriority.HIGH })
          return false
        }
        case ERROR_CODES.USER_FROM_BANNED_STATE:{
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: errorText
          }, { translate: false, priority: ToasterPriority.HIGH })
          return false
        }
        default:
          self.rootStore.onApiError({ error, dynamicValues, defaultError: 'validateDepositAmountFailed', sentryLogText: 'validateDepositAmount' })
          return false
      }
    } finally {
      if (isValidDepositAmount && self.gstApplicableOnDeposit && !self.shouldShowGstFreePopup) {
        const shouldNotShowGstFreePopup = yield Storage.load('SHOULD_NOT_SHOW_GST_POPUP')
        if (!shouldNotShowGstFreePopup) {
          self.shouldShowGstFreePopup = false
          yield Storage.save('SHOULD_NOT_SHOW_GST_POPUP', true)
        }
      } else {
        self.shouldShowGstFreePopup = false
      }
    }
  }),
  getCardInfo: flow(function *(cardNumber) {
    try {
      const payload = { card_digit: cardNumber }
      const { msg } = yield Api.getCardInfo(payload)
      return msg?.cardType
    } catch (error) {
      console.log('Error: ', error)
    }
  }),
  getCurrentPaymentStatus: flow(function *(juspayResponse) {
    try {
      const txnId = self.paymentParameters.txnId
      const limitParams = self.rootStore.UserStore.userPartialBanned ? { with_deposit_limits: true } : {}
      const payload = { txn_id: txnId, ...limitParams }
      const result = yield Api.getPaymentStatus(payload)
      self.paymentStatusInfo = { ...result.msg[0], txnId, error: false }
      if (juspayResponse && juspayResponse?.errorMessage === UserActions.USER_ABORTED) {
        self.paymentStatusInfo = { ...result.msg[0], txnId, error: false, paymentStatus: PaymentStatus.FAILED, status: PaymentStatus.FAILED }
        self.rootStore.CashierStore.forceFailPayment(txnId, { skip_threshold: true })
      }
      const paymentStatus = self.paymentStatusInfo?.paymentStatus?.toLowerCase()
      if (paymentStatus === PaymentStatus.PENDING) {
        self.rootStore.AppStateStore.setShowPendingTransactionModal(true)
      } else {
        self.rootStore.CashierStore.addClosedTransactionId(txnId)
      }
      self.rootStore.CashierStore.pendingDeposits[txnId] = self.paymentStatusInfo
      self.rootStore.UserStore.updateSelectedStateName(self.paymentStatusInfo?.userSelectedState)

      return paymentStatus
    } catch (error) {
      self.paymentStatusInfo = { ...self.paymentStatusInfo, error: true, paymentStatus: 'NA' }
      self.rootStore.onApiError({ error, defaultError: 'fetchPaymentStatusFailed', sentryLogText: 'getPaymentStatus' })
      return 'NA'
    }
  }),

  getGstInvoiceUrl: flow(function *(txnId) {
    try {
      const payload = { txn_id: txnId }
      const result = yield Api.getGstInvoiceUrl(payload)
      const { url } = result?.msg || {}
      return url
    } catch {
      Logger.log(`Get gst invoice error: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
    }
  }),

  getWithdrawPaymentStatus: flow(function *(txnId: string) {
    try {
      const transformResponse = ({ response }) => {
        const { data } = response
        return { ...data, paymentStatus: data.status }
      }
      const payload = { txn_id: txnId, type: 'withdraw' }
      const result = yield Api.getWithdrawStatus(payload, transformResponse)
      return result.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'fetchPaymentStatusFailed', sentryLogText: 'getPaymentStatus' })
    }
  }),

  updateDepositLimits: (data) => {
    self.amountSuggestions = data.amountSuggestions
    self.dailyTotalDepositUpi = data.dailyTotalDepositUpi
    self.gstRate = data.gstRate
    self.gstRefundRate = data.gstRefundRate
    self.gatewayFee = data.gatewayFee
    self.depositLimits = data.depositLimits
    self.kycStatus = data.kycStatus
    self.userGstCollectionRate = data.userGstCollectionRate
    self.gatewayFees = data.gatewayFees
    self.deductGstInTwoParts = data.deductGstInTwoParts
  },

  updateIsAmountSuggestionDetailsFetched: (value) => {
    self.isAmountSuggestionDetailsFetched = value
  },

  getAddCashAmountSuggestions: flow(function *(aic = false) {
    try {
      self.isAmountSuggestionDetailsFetched = false
      const payload = aic ? { aic: true } : {}
      const result = yield Api.getAddCashAmountSuggestionsV2(payload)
      result?.msg && self.updateDepositLimits(result?.msg)
      self.isAmountSuggestionDetailsFetched = true
    } catch (error){
      self.rootStore.onApiError({ error, defaultError: 'defaultErrorMessages', sentryLogText: 'getAddCashAmountSuggestions' })
    }
  }),

  deleteCard: flow(function *(paymentOptionId: string) {
    try {
      const payload = { payment_option_id: paymentOptionId }
      yield Api.deleteCard(payload)
      return true
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'deleteCardFailed', sentryLogText: 'deleteCard' })
      return false
    }
  })
})

const views = self => ({
  get aicMembershipDepositAmount() {
    const walletBalance = self.rootStore.CashierStore.getWalletBalance
    return self.isAicMembershipAdded ? Math.max(0, (self.selectedAicPackage?.discountedPrice || 0) - (self.useWalletBalanceForAic ? walletBalance : 0)) : 0
  },
  get filteredUpiList() {
    const searchText = self.searchedUpiText?.trim().toLowerCase()
    if (searchText) {
      return self.upiList.filter((upi) => (upi.name + upi.code)?.toLowerCase().includes(searchText))
    } else {
      return self.upiList
    }
  },
  get filteredWalletList() {
    const searchText = self.searchedWalletText?.trim().toLowerCase()
    if (self.searchedWalletText) {
      return self.walletsList.filter((wallet) => (wallet.name + wallet.code)?.toLowerCase().includes(searchText))
    } else {
      return self.walletsList
    }
  },
  get filteredBankList() {
    const searchText = self.searchedBankText?.trim().toLowerCase()
    if (self.searchedBankText) {
      return self.bankList.filter((bank) => (bank.name + bank.code)?.toLowerCase().includes(searchText))
    } else {
      return self.bankList
    }
  },

  get recommendedPaymentMethodList() {
    const genericMethods = []
    self.rootStore.AppStaticConfigStore.cashierConfig?.recommendedDepositMethods?.generic.forEach(option => {
      const optionCode = option.code
      const { paymentModesLowSuccessRate, disableDownMethods } = self.rootStore.AppStaticConfigStore.cashierConfig

      if (option.type === 'wallet') {
        const wallet = self.walletsList?.find(wallet => wallet.code === optionCode)
        if (wallet) {
          const isWalletDown = wallet.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.WALLET) ||
            paymentModesLowSuccessRate.includes(option.code)
          const isWalletFluctuating = wallet.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
          const updatedOption = {
            ...option,
            ...wallet,
            isFluctuate: isWalletFluctuating || (!disableDownMethods && isWalletDown),
            isDown: disableDownMethods && isWalletDown
          }
          genericMethods.push(updatedOption)
        }
      } else if (option.type === 'netbanking') {
        const bank = self.bankList?.find(bank => bank.code === optionCode)
        if (bank) {
          const isNbDown = bank.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.NETBANKING) ||
            paymentModesLowSuccessRate.includes(option.code)
          const isNbFluctuating = bank.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
          const updatedOption = {
            ...option,
            ...bank,
            isFluctuate: isNbFluctuating || (!disableDownMethods && isNbDown),
            isDown: disableDownMethods && isNbDown
          }
          genericMethods.push(updatedOption)
        }
      } else if (option.type === 'upi') {
        const upiApp = self.upiList?.find(upiApp => upiApp.code === optionCode)
        if (upiApp) {
          const isUPIDown = upiApp.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.UPI) ||
            paymentModesLowSuccessRate.includes(option.code)
          const isUPIFluctuating = upiApp.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
          const updatedOption = {
            ...option,
            ...upiApp,
            isFluctuate: isUPIFluctuating || (!disableDownMethods && isUPIDown),
            isDown: disableDownMethods && isUPIDown
          }
          genericMethods.push(updatedOption)
        }
      }
    })
    return genericMethods

  },

  get recommendedNetBankingList() {
    const bankList = []
    const activeNetBankingCodes = []
    const recommendedConfigNetBanking = self.rootStore.AppStaticConfigStore.cashierConfig?.recommendedDepositMethods?.netbanking || []
    const paymentModesLowSuccessRate = self.rootStore.AppStaticConfigStore.cashierConfig?.paymentModesLowSuccessRate || ''
    const { disableDownMethods } = self.rootStore.AppStaticConfigStore.cashierConfig
    recommendedConfigNetBanking.forEach(option => {
      const bank = self.bankList.find(bank => option.code?.includes(bank.code))
      if (bank) {
        const isBankDown = bank.transactionSuccessRate === TransactionSuccessRate.DOWN ||
          paymentModesLowSuccessRate.includes(PaymentMethodSections.NETBANKING) ||
          paymentModesLowSuccessRate.includes(option.code)
        const isBankFluctuating = bank.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
        bankList.push({
          ...option,
          ...bank,
          isFluctuate: isBankFluctuating || (!disableDownMethods && isBankDown),
          isDown: disableDownMethods && isBankDown
        })
      }
    })

    if (bankList.length < recommendedConfigNetBanking.length) {
      for (const bank of self.bankList) {
        if (!activeNetBankingCodes.includes(bank.code)) {
          const isBankDown = bank.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.NETBANKING) ||
            paymentModesLowSuccessRate.includes(bank.code)
          const isBankFluctuating = bank.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
          bankList.push({
            ...bank,
            isFluctuate: isBankFluctuating || (!disableDownMethods && isBankDown),
            isDown: disableDownMethods && isBankDown
          })
        }
        if (bankList.length === recommendedConfigNetBanking.length) break
      }
    }
    return bankList
  },

  get recommendedWalletList() {
    const walletsList = []
    const activeWalletCodes = []
    const recommendedConfigWallet = self.rootStore.AppStaticConfigStore.cashierConfig?.recommendedDepositMethods?.wallet || []
    const paymentModesLowSuccessRate = self.rootStore.AppStaticConfigStore.cashierConfig?.paymentModesLowSuccessRate || ''
    const { disableDownMethods } = self.rootStore.AppStaticConfigStore.cashierConfig
    recommendedConfigWallet.forEach(option => {
      const wallet = self.walletsList.find(wallet => option.code?.includes(wallet.code))
      if (wallet) {
        activeWalletCodes.push(wallet.code)
        const isWalletDown = wallet.transactionSuccessRate === TransactionSuccessRate.DOWN ||
          paymentModesLowSuccessRate.includes(PaymentMethodSections.WALLET) ||
          paymentModesLowSuccessRate.includes(option.code)
        const isWalletFluctuating = wallet.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE

        walletsList.push({
          ...option,
          ...wallet,
          isFluctuate: isWalletFluctuating || (!disableDownMethods && isWalletDown),
          isDown: disableDownMethods && isWalletDown
        })
      }
    })
    if (walletsList.length < recommendedConfigWallet.length) {
      for (const wallet of self.walletsList) {
        if (!activeWalletCodes.includes(wallet.code)) {
          const isWalletDown = wallet.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.WALLET) ||
            paymentModesLowSuccessRate.includes(wallet.code)
          const isWalletFluctuating = wallet.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE

          walletsList.push({
            ...wallet,
            isFluctuate: isWalletFluctuating || (!disableDownMethods && isWalletDown),
            isDown: disableDownMethods && isWalletDown
          })
        }
        if (walletsList.length === recommendedConfigWallet.length) break
      }
    }
    return walletsList
  },

  get recommendedUpiList() {
    const upiList = []
    const activeUpiCodes = []
    const recommendedConfigUpi = self.rootStore.AppStaticConfigStore.cashierConfig?.recommendedDepositMethods?.upi || []
    const paymentModesLowSuccessRate = self.rootStore.AppStaticConfigStore.cashierConfig?.paymentModesLowSuccessRate || ''
    const { disableDownMethods } = self.rootStore.AppStaticConfigStore.cashierConfig
    recommendedConfigUpi.forEach(option => {
      const upi = self.upiList.find(upi => option.code?.includes(upi.code))
      if (upi) {
        activeUpiCodes.push(upi.code)
        const isUpiDown = upi.transactionSuccessRate === TransactionSuccessRate.DOWN ||
          paymentModesLowSuccessRate.includes(PaymentMethodSections.UPI) ||
          paymentModesLowSuccessRate.includes(upi.code)
        const isUpiFluctuating = upi.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
        upiList.push({
          ...option,
          ...upi,
          isFluctuate: isUpiFluctuating || (!disableDownMethods && isUpiDown),
          isDown: disableDownMethods && isUpiDown
        })
      }
    })
    if (upiList.length < recommendedConfigUpi.length) {
      for (const upi of self.upiList) {
        if (!activeUpiCodes.includes(upi.code)) {
          const isUpiDown = upi.transactionSuccessRate === TransactionSuccessRate.DOWN ||
            paymentModesLowSuccessRate.includes(PaymentMethodSections.UPI) ||
            paymentModesLowSuccessRate.includes(upi.code)
          const isUpiFluctuating = upi.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
          upiList.push({
            ...upi,
            isFluctuate: isUpiFluctuating || (!disableDownMethods && isUpiDown),
            isDown: disableDownMethods && isUpiDown
          })
        }
        if (upiList.length === recommendedConfigUpi.length) break
      }
    }
    return upiList
  }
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
    gatewayFees: {},
    minDepositForAppliedCode: 0,
    paymentUrl: '',
    newUPI: '',
    customerId: null,
    isPaymentGatewayLoading: false,
    isValidateDepositAmountLoading: false,
    paymentModes: Object.values(PaymentModes),
    selectedPaymentMethod: '',
    selectedNetBankingOption: { value: '', label: '', code: '' },
    paymentParameters: { surl: '', furl: '', txnId: '' },
    isGettingPaymentStatus: true,
    selectedWallet: { name: '', code: '' },
    appliedDepositCode: null,
    amountSuggestions: null,
    lastTransactionId: '',
    paymentStatusInfo: defaultPaymentStatusInfo,
    cardsList: [],
    orderInfo: {
      id: '',
      orderId: '',
      clientAuthToken: '',
      clientTokenExpiry: 0
    },
    newCard: {
      cardNo: '',
      expiryDate: '',
      name: '',
      paymentOptionId: '',
      cvv: ''
    },
    savedCardsList: [],
    searchedUpiText: '',
    walletsList: [],
    upiList: [],
    searchedWalletText: '',
    bankList: [],
    searchedBankText: '',
    redirectionParams: null,
    gstApplicableOnDeposit: false,
    shouldShowGstFreePopup: false,
    amountToBeCredited: 0,
    gst: {},
    dailyTotalDepositUpi: 0,
    gstRate: 28,
    gstRefundRate: 0,
    deductGstInTwoParts: false,
    gatewayFee: {
      feeRate: 0,
      discFeeRate: 0,
      feeGstRate: 0,
      maxCap: 0,
      lastPaymentMode: '',
      lastPaymentModeDetails: {
        payCode: ''
      }
    },
    depositLimits: {
      available: 0,
      consumed: 0,
      availableCount: 0,
      consumedCount: 0,
      typeAmount: '',
      typeCount: '',
      perTxnLimit: 0
    },
    kycStatus: false,
    userGstCollectionRate: 0,
    selectedAicPackage: {} as AicPackageType,
    aicMembershipAmount: 0,
    useWalletBalanceForAic: false,
    isAicMembershipAdded: false,
    isAmountSuggestionDetailsFetched: false
  }))
