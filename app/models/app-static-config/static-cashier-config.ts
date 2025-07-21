export const cashierConfig = {
  disableDownMethods: true,
  unsupportedCardTypes: ['AMERICAN-EXPRESS', 'DINERS-CLUB', 'DINERS'],
  unsupportedCardMessage: 'We don’t accept AMEX and Diners Club. Please use a different card.',
  nudgeInitiatedDate: '2024-03-10 00:00:00',
  depositTimeout: 601000,
  bannedState: ['Andhra Pradesh', 'Assam', 'Gujarat', 'Odisha', 'Telangana'],
  depositLimitNudge: {
    count: 3,
    limitPercentage: 75
  },
  didYouKnowFacts: [
    'PokerBaazi processes more than 5,000 withdrawals every day.',
    'The fastest withdrawals on PokerBaazi take less than 1 second.',
    'Information regarding your withdrawals is stored in a secure operating environment and is kept strictly confidential.',
    'Every month more than 20,000 players make withdrawals on PokerBaazi.',
    'You can check your withdrawal history in 3 quick steps: Wallet > My Transactions > Withdrawals'
  ],
  isCommissionWithdrawEnabled: true,
  ledgerResetNudgesEndDate: '2024-04-14 00:00:00',
  messages: {
    commissionDescription:
      'This represents the amount of withdrawable rewards received, subject to 5% TDS.\nThis can also be transferred to your cash',
    commissionEnterAmountDescription: 'You can either withdraw all with 5% tds or transfer to poker wallet'
  },
  noBankAddedMessage: 'Currently there are no bank account details linked to your PokerBaazi account.',
  paymentModesLowSuccessRate: [],
  paymentStatusPollingInterval: 5000,
  processingFeeDialogueContent: {
    description:
      'A processing fee is charged by payment gateways based on your preferred mode of payment like Credit Card/Debit Card/Net Banking/Wallet/UPI.',
    subheading: '',
    title: 'Processing Fee Applicable'
  },
  recommendedDepositMethods: {
    generic: [
      {
        code: 'GPay',
        displayName: 'Google Pay',
        imageId: 'image_pay_gpay',
        type: 'upi'
      },
      {
        code: 'GooglePay',
        displayName: 'Google Pay',
        imageId: 'image_pay_gpay',
        type: 'upi'
      },
      {
        code: 'PhonePe',
        displayName: 'PhonePe UPI',
        imageId: 'image_pay_phonepe',
        type: 'upi'
      }
    ],
    netbanking: [
      {
        code: 'NB_AXIS'
      },
      {
        code: 'NB_KOTAK|KKBK'
      },
      {
        code: 'NB_YESB|YESB'
      },
      {
        code: 'NB_FED'
      },
      {
        code: 'NB_INDUS|INDB'
      }
    ],
    upi: [
      {
        code: 'GPay|GooglePay'
      },
      {
        code: 'PhonePe'
      },
      {
        code: 'Paytm'
      }
    ],
    wallet: [
      {
        code: 'PAYTM|airtelmoney'
      },
      {
        code: 'PHONEPE|mobikwik'
      },
      {
        code: 'PAYZAPP|olamoney'
      },
      {
        code: 'FREECHARGE'
      },
      {
        code: 'JIOMONEY|jiomoney'
      }
    ]
  },
  showWithdrawUpiBadge: true,
  suggestedAddCashAmounts: [1000, 3000, 5000],
  withdrawCountLimitsConfig: {
    withdrawCountLimitThreshold: 3,
    withdrawLimitsNoteDisplayCount: 3
  },
  withdrawDeductionDialogContent: {
    instant: '__INSTANT_WITHDRAW_FEE__% of withdrawal amount. You can check your instant withdrawal limit in the table below-',
    standard: 'Currently, fee is not applicable on standard withdrawals.',
    subHeading: 'Deductions include a withdrawal fee and TDS:',
    tds: 'As per law, it is calculated @__TDS_PERCENTAGE__% of net winnings.',
    withdrawalFee:
      'A small fee helps us facilitate safe & secure transactions where you can enjoy seamless, on-demand withdrawals any time.',
    standardWithdrawalCountText: 'First __STANDARD_WITHDRAW_COUNT__ standard withdrawals free every month, after that __STANDARD_WITHDRAW_FEE__% of withdrawal amount.'
  },
  withdrawFailedMessage:
    'Sorry, the transaction failed as your bank server is not responding. Please retry after sometime or try withdrawing to a different bank account.',
  withdrawFinalTimeout: 60000,
  withdrawFlowMessages: {
    instant: {
      fee: 'If money doesn\'t get credited to your account in 10 min, we\'ll refund the fee to your PB wallet.',
      feeRefunded: 'Instant withdrawal fee refunded to your PB wallet.',
      noFee: 'Please wait, we will update the final status of your withdrawal within 10 minutes.'
    },
    standard: {
      desc: 'Processed by the end of next calendar day'
    }
  },
  withdrawPendingMessage:
    'Please allow us some time as your bank server is not responding. If the amount does not get credited to your bank account in 10 minutes, we will return the withdrawal fee to your PokerBaazi wallet.',
  withdrawPlacedHeadingSubtitle: 'Amount will be credited to your bank account by 5PM next calendar day.',
  withdrawPlacedHeadingTitle: 'Yay! You\'re all set.',
  withdrawProcessingMessage: 'This usually takes less than 10 seconds.',
  withdrawStatusFinalPollingInterval: 5000,
  withdrawStatusPollingInterval: 2000,
  withdrawTimeout: 10000,
  withdrawalsUptoMessage: 'Up to ₹1Lac per transaction',
  birthdayDepositCode: 'BIRTHDAY',
  paymentButtonsDebounce: 1000,
  withdrawSettingIconContent: {
    standardFreeWithdrawalInitialText: '*__STANDARD_WITHDRAW_COUNT__ Free every month ',
    standardFreeWithdrawalLaterText: 'then fee applicable @__STANDARD_WITHDRAW_FEE__%',
    standardNoWithdrawalText: 'Fee Applicable at __STANDARD_WITHDRAW_FEE__% on all Standard Withdrawals',
    cohortFreeWithdrawalText: '__STANDARD_WITHDRAW_COUNT__ Standard Withdrawals of the month is free from processing fee',
    cohortNoFreeWithdrawalText: 'All Standard Withdrawals will be charged at __STANDARD_WITHDRAW_FEE__%'
  },
  withdrawflowStandardNoFreeText: 'Fee Applicable at __STANDARD_WITHDRAW_FEE__%',
  tdsPromotionPopupMaxViewCount: 2,
  tdsPromoPopupContent: {
    subHeader: 'Get TDS-Free Withdrawals',
    info1: 'Enjoy __WITHDRAW_COUNT__ TDS-Free withdrawals up to ₹__MAX_WINNING__',
    info2: 'Get TDS refunded instantly in your PB Wallet*',
    info3: 'Limited Time Offer—!\nValid till __TILL_DATE__',
    infoModalHeader: 'GET TDS-FREE WITHDRAWALS\n UP TO ₹__MAX_WINNING__!',
    bannerLink: 'https://mobile.alphabetabox.com/config/assets/tds-promotion/tds-promo-banner.webp'
  },
  tdsProgressTile: {
    header: 'TDS Carnival',
    subHeader: 'Enjoy __WITHDRAW_COUNT__ TDS-Free withdrawals up to ₹__MAX_WINNING__'
  },
  withdrawInfoTdsText: 'TDS, if applicable, applies to the net withdrawal after fees.',
  withdrawFlowStandardCountExhaustedText: 'Free withdrawal next available from 1st __NEXT_MONTH__',
  totalCashbackSavings: {
    isTotalCashbackSavingsEnabled: false,
    savingsText: 'You play, we reward. See what you’ve earned!',
    nudgeTitle: 'Total Giveaway',
    nudgeTagText: 'NEW',
    nudgeImageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/cashback-savings-new.webp',
    breakdown: {
      header: 'Total Giveaway',
      description: 'Track your cumulative benefits of this financial year.',
      imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/total-savings-gradient.webp',
      column1Name: 'Sources',
      column2Name: 'Amount',
      items: [
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/gst-bonus.webp',
          label: 'GST Bonus',
          key: 'gstBonus'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/tds-bonus.webp',
          label: 'TDS Bonus',
          key: 'tdsBonus'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/allin-club-savings.webp',
          label: 'ALL-IN Club Savings',
          key: 'aicSavings'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/leaderboard-winnings.webp',
          label: 'Leaderboard Winnings',
          key: 'leaderboardAndPromotionalWinnings'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/task-rewards.webp',
          label: 'Task Rewards',
          key: 'taskRewards'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/ofp-rewards.webp',
          label: 'OFP Rewards',
          key: 'ofpRewards'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/fixed-rakeback.webp',
          label: 'Fixed Rakeback',
          key: 'fixedRakeback'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/bonus-via-personalised-targets.webp',
          label: 'Bonus via Missions',
          key: 'personalisedTargetAmount'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/tickets-via-personalised-targets.webp',
          label: 'Tickets via Missions',
          key: 'personalisedTargetTournamentTicketIssued'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/freeroll-winnings.webp',
          label: 'Freeroll Winnings',
          key: 'freerollWinnings'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/free-tickets-issued.webp',
          label: 'Free Tickets Issued',
          key: 'freeTicketsIssued'
        },
        {
          label: 'Manual Rakeback',
          key: 'manualRakeback',
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/manual-rakeback.webp'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/tickets-via-deposit-codes.webp',
          label: 'Tickets via Deposit Codes',
          key: 'ticketsViaDepositCode'
        },
        {
          imageLink: 'https://mobile.alphabetabox.com/config/assets/cashier/bonus-via-deposit-codes.webp',
          label: 'Bonus via Deposit Codes',
          key: 'bonusViaDepositCode'
        },
        {
          label: 'Total Giveaway',
          key: 'totalSavings'
        }
      ]
    },
    modal: {
      title: 'What is Total Giveaway?',
      subTitle: 'Your Total Giveaway is the combined value of all rewards, bonuses, and promotional benefits you’ve received on PokerBaazi in the financial year. This includes rakeback, bonuses, leaderboard winnings, free tickets, and more — all in one place for easy tracking.'
    }
  },
  isNewWithdrawApi: false
}
