export const transactionLimitValidationErrors = {
  numberOfTransactions: {
    dayLowerthanPerTransaction: false,
    weekLowerthanPerDay: false,
    monthLowerthanWeek: false,
    limitPerTransaction: false
  },
  depositLimitAmount: {
    dayLowerthanPerTransaction: false,
    weekLowerthanPerDay: false,
    monthLowerthanWeek: false,
    limitPerTransaction: false
  }
}

export const ResponsibleGamingStoreData = {
  pokerBreakStore: {
    pokerBreakOptionList: [{ label: '', value: '' }],
    selectedOption: { label: '', value: '' },
    defaultOption: { label: '', value: '' },
    customDate: '',
  },
  tableLimitStore: {
    cashLimitStore: {
      cashLimitOptionList: [{ value: '', label: '' }],
      selectedOption: { label: '', value: '' },
      defaultOption: { label: '', value: '' },
      updatedDate: '',
    },
    ofcLimitStore: {
      ofcLimitOptionList: [{ value: '', label: '' }],
      selectedOption: { label: '', value: '' },
      defaultOption: { label: '', value: '' },
      updatedDate: '',
    },
  },
  depositLimitStore: {
    originalStore: {
      limitPerTransaction: { numberOfTransactions: '1', depositLimitAmount: '' },
      limitPerDay: { numberOfTransactions: '', depositLimitAmount: '' },
      limitPerWeek: { numberOfTransactions: '', depositLimitAmount: '' },
      limitPerMonth: { numberOfTransactions: '', depositLimitAmount: '' },
    },
    editStore: {
      limitPerTransaction: { numberOfTransactions: '', depositLimitAmount: '' },
      limitPerDay: { numberOfTransactions: '', depositLimitAmount: '' },
      limitPerWeek: { numberOfTransactions: '', depositLimitAmount: '' },
      limitPerMonth: { numberOfTransactions: '', depositLimitAmount: '' },
    },
    errors: transactionLimitValidationErrors,
    updatedDate: '',
    isWinningPlayer: false
  },
}
