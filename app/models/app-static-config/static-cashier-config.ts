export const cashierConfig = {
  nudgeInitiatedDate: '2024-03-10 00:00:00',
  depositTimeout: 601000,
  bannedState: ['Andhra Pradesh', 'Assam', 'Gujarat', 'Odisha', 'Telangana'],
  suggestedAddCashAmounts: [1000, 3000, 5000],
  isCommissionWithdrawEnabled: false,
  showFTDBanner: true,
  messages: {
    commissionDescription: 'This represents the amount of withdrawable rewards received, subject to 30% TDS.\nThis can also be transferred to your cash',
    commissionEnterAmountDescription: 'You can either withdraw all with 30% tds or transfer to poker wallet',
  },
  paymentModesLowSuccessRate: [],
  paymentStatusPollingInterval: 5000,
  recommendedDepositMethods: {
    generic: [
      {
        imageId: 'image_pay_gpay',
        displayName: 'Google Pay',
        code: 'GPay',
        type: 'upi',
      },
      {
        imageId: 'image_pay_gpay',
        displayName: 'Google Pay',
        code: 'GooglePay',
        type: 'upi',
      },
      {
        imageId: 'image_pay_phonepe',
        displayName: 'PhonePe UPI',
        code: 'PhonePe',
        type: 'upi',
      },
    ],
    netbanking: [
      { code: 'NB_AXIS' },
      { code: 'NB_KOTAK|KKBK' },
      { code: 'NB_YESB|YESB' },
      { code: 'NB_FED' },
      { code: 'NB_INDUS|INDB' }
    ],
    wallet: [
      { code: 'PAYTM|airtelmoney' },
      { code: 'PHONEPE|mobikwik' },
      { code: 'PAYZAPP|olamoney' },
      { code: 'FREECHARGE' },
      { code: 'JIOMONEY|jiomoney' },
    ],
    upi: [
      { code: 'GPay|GooglePay' },
      { code: 'PhonePe' },
      { code: 'Paytm' }
    ],
  },
  withdrawStatusPollingInterval: 2000,
  withdrawTimeout: 10000,
  showWithdrawUpiBadge: true,
  withdrawStatusFinalPollingInterval: 5000,
  withdrawFinalTimeout: 60000,
  didYouKnowFacts: [
    "PokerBaazi processes more than 5,000 withdrawals every day.",
    "The fastest withdrawals on PokerBaazi take less than 1 second.",
    "Information regarding your withdrawals is stored in a secure operating environment and is kept strictly confidential.",
    "Every month more than 20,000 players make withdrawals on PokerBaazi.",
    "You can check your withdrawal history in 3 quick steps: Wallet > My Transactions > Withdrawals"
  ],
  withdrawPlacedHeadingTitle: "Yay! You're all set.",
  withdrawPlacedHeadingSubtitle: "Amount will be credited to your bank account by the end of next calendar day.",
  withdrawFailedMessage: 'Sorry, the transaction failed as your bank server is not responding. Please retry after sometime or try withdrawing to a different bank account.',
  withdrawProcessingMessage: "This usually takes less than 10 seconds.",
  withdrawPendingMessage: "Please allow us some time as your bank server is not responding. If the amount does not get credited to your bank account in 30 minutes, we will return the withdrawal fee to your PokerBaazi wallet.",
  withdrawalsUptoMessage: 'Up to ₹1Lac per transaction',
  noBankAddedMessage: 'Currently there are no bank account details\nlinked to your PokerBaazi account.',
  depositLimitNudge: {
    count: 3,
    limitPercentage: 75
  },
  withdrawCountLimitsConfig: {
    withdrawLimitsNoteDisplayCount: 3,
    withdrawCountLimitThreshold: 3
  },
}
