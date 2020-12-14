import { types } from 'mobx-state-tree'

export const ReferralData = {
  referralCode: {
    referalCode: '',
    friendsInvited: 0,
    rackbackEarned: 0,
    moreToEarn: 0,
  },
  referralTransacion: [],
  referralList: [{
    referralName: '',
    totalMoneyEarned: 0,
    fTD: 0,
    kycStatus: '',
    totalDeposit: 0,
  },
  ],
}
