export const cashierConfig = {
  depositTimeout: 901000,
  bannedState: ["Andhra Pradesh", "Assam", "Gujarat", "Odisha", "Telangana"],
  suggestedAddCashAmounts: [100, 500, 2500],
  isCommissionWithdrawEnabled: true,
  messages: {
    commissionDescription: "This represents the amount of withdrawable rewards received, subject to 5% TDS.\nThis can also be transferred to your cash",
    commissionEnterAmountDescription: "You can either withdraw all with 5% tds or transfer to poker wallet"
  },
  paymentModesCustomIcons: {
    PAYTM: {
      dark: 'https://img.icons8.com/color/512/paytm.png',
      light: 'https://assets.materialup.com/uploads/c565f4bf-998f-49b6-b691-f0f371141a23/preview.jpg'
    }
  },
  paymentModesLowSuccessRate: [],
  paymentStatusPollingInterval: 5000,
  recommendedPaymentMethods: {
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
      {
        code: 'NB_AXIS',
      },
      {
        code: 'NB_KOTAK',
      },
      {
        code: 'NB_YESB',
      },
      {
        code: 'NB_FED',
      },
      {
        code: 'NB_INDUS',
      }
    ],
    wallet: [
      {
        code: 'PAYTM',
      },
      {
        code: 'PHONEPE',
      },
      {
        code: 'PAYZAPP',
      },
      {
        code: 'FREECHARGE',
      },
      {
        code: 'JIOMONEY',
      }
    ],
    upi: [
      {
        code: 'GPay|GooglePay',
      },
      {
        code: 'PhonePe',
      },
      {
        code: 'Paytm',
      }
    ]
  }
}
