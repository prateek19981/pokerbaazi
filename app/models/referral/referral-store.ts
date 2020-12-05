import { flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'

const ReferralCodeTypes = types
  .model('ReferralCodeTypes', {
    referalCode: types.string,
    friendsInvited: types.number,
    rackbackEarned: types.number,
  })

const ReferralListTypes = types
  .model('ReferralListTypes', {
    referralName: types.string,
    totalMoneyEarned: types.number,
  })

const ReferralTransactionTypes = types
  .model('ReferralTransactionTypes', {
    referralName: types.string,
    bonusType: types.string,
    bonusAmount: types.number,
    date: types.string,
  })

const Referral = types
  .model('Referral', {
    referralCode: types.maybe(ReferralCodeTypes),
    referralTransacion: types.array(ReferralTransactionTypes),
    referralList: types.array(ReferralListTypes),
  })
  .views((self) => ({}))
  .actions((self) => {

    const updateReferralCodeData = (data) => {
      self.referralCode = data
      console.log('referralcode', self.referralCode)
    }

    const updateReferralTransactionData = (data) => {
      self.referralTransacion = data
      console.log('referraltransaction', self.referralTransacion)

    }

    const updateReferralListData = (data) => {
      self.referralList = data
      console.log('referrallist', self.referralList)

    }

    const fetchReferralCode = flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getReferralCode()
        const { referralCodeData } = msg
        updateReferralCodeData(referralCodeData)
      } catch (e) {
        console.log(e)
      }
    })

    const fetchReferralTransaction = flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getReferralTransactions()
        const { referralTransaction } = msg
        updateReferralTransactionData(referralTransaction)
      } catch (e) {
        console.log(e)
      }
    })

    const fetchReferralList = flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getReferralList()
        const { referralList } = msg
        updateReferralListData(referralList)
      } catch (e) {
        console.log(e)
      }
    })

    return { fetchReferralCode, fetchReferralTransaction, fetchReferralList }

  })

export default Referral
