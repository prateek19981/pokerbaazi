export const cashierConfig = {
  bannedState: ["Andhra Pradesh", "Assam", "Gujarat", "Odisha", "Telangana"],
  suggestedAddCashAmounts: [100, 500, 2500],
  isCommissionWithdrawEnabled: true,
  messages: {
    commissionDescription: "This represents the amount of withdrawable rewards received, subject to 5% TDS.\nThis can also be transferred to your cash",
    commissionEnterAmountDescription: "You can either withdraw all with 5% tds or transfer to poker wallet"
  },
  recommendedPaymentModes: {
    netBanking: [
      {
        imageId: 'image_axis',
        name: 'AXIS',
        code: 'NB_AXIS',
        transactionSuccessRate: 'GOOD'
      },
      {
        imageId: 'image_kotak',
        name: 'KOTAK',
        code: 'NB_KOTAK',
        transactionSuccessRate: 'GOOD'
      },
      {
        imageId: 'image_yes',
        name: 'YES',
        code: 'NB_YESB',
        transactionSuccessRate: 'GOOD'
      },
    ]
  }
}
