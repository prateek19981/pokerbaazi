export const transactionLimitValidationErrors = {
  numberOfTransactions: {
    dayLowerThanPerTransaction: false,
    weekLowerThanPerDay: false,
    monthLowerThanWeek: false,
    limitPerTransaction: false
  },
  depositLimitAmount: {
    dayLowerThanPerTransaction: false,
    weekLowerThanPerDay: false,
    monthLowerThanWeek: false,
    limitPerTransaction: false
  }
}

export const ResponsibleGamingData = {
  PokerBreakStore: {
    pokerBreakOptionList: [{ label: '', value: '' }],
    selectedOption: { label: '', value: '' },
    defaultOption: { label: '', value: '' },
    customDate: '',
  },
  TableLimitStore: {
    CashLimitStore: {
      cashLimitOptionList: [{ value: '', label: '' }],
      selectedOption: { label: '', value: '' },
      defaultOption: { label: '', value: '' },
      updatedDate: '',
    },
    OfcLimitStore: {
      ofcLimitOptionList: [{ value: '', label: '' }],
      selectedOption: { label: '', value: '' },
      defaultOption: { label: '', value: '' },
      updatedDate: '',
    },
  },
  DepositLimitStore: {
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
