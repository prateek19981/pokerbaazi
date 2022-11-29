export const cashierConfig = {
  bannedState: ["Andhra Pradesh", "Assam", "Gujarat", "Odisha", "Telangana"],
  suggestedAddCashAmounts: [100, 500, 2500],
  isCommissionWithdrawEnabled: true,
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
