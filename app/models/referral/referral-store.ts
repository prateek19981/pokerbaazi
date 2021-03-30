import { flow, types } from 'mobx-state-tree'

import { WALLET_TRANSACTION_CONSTANTS } from '../../services/account-api/constants'
import { DialogModel, DialogStateEnum, SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Api } from '../../services/account-api/network/api'
import { get } from 'lodash'

const ReferralCodeTypes = types
  .model('ReferralCodeTypes', {
    referalCode: types.string,
    friendsInvited: types.number,
    rackbackEarned: types.number,
    moreToEarn: types.number,
  })

const ReferralListTypes = types
  .model('ReferralListTypes', {
    referralName: types.string,
    totalMoneyEarned: types.number,
    fTD: types.number,
    kycStatus: types.string,
    totalDeposit: types.number,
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
    referralCode: ReferralCodeTypes,
    referralTransacion: types.array(ReferralTransactionTypes),
    referralList: types.array(ReferralListTypes),
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  // .views((self) => ({}))
  .volatile(() => ({
    isLoading: true,
    isreferralListLoad: false,
    isTransactionlistLoad: false,
  }))
  .actions((self) => {
    const updateReferralCodeData = (data) => {
      self.referralCode = data
      // console.log('referralcode', self.referralCode)
    }

    const updateReferralTransactionData = (data) => {
      self.referralTransacion = data
      self.isTransactionlistLoad = true
      // console.log('referraltransaction', self.referralTransacion)

    }

    const updateLoader = () => {
      self.isreferralListLoad = false
      self.isTransactionlistLoad = false
    }

    const updateReferralListData = (data) => {
      self.referralList = data
      self.isreferralListLoad = true
      // console.log('referrallist', self.referralList)

    }

    const fetchReferralCode = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const { msg } = yield Api.getReferralCode()
        const { referralCodeData } = msg
        self.isLoading = false
        updateReferralCodeData(referralCodeData)
      } catch (e) {
        self.isLoading = false
        console.error(e)
      }
    })

    const fetchReferralTransaction = flow(function* (screenId: string, tranxPeriod?: string) {
      // console.log('tranxperiod', tranxPeriod)
      const params = [
        { key: 'txn_period', value: tranxPeriod },
      ]
      try {
        self.isLoading = true
        const { msg } = yield Api.getReferralTransactions(params)
        self.isLoading = false
        const { referralTransaction } = msg
        updateReferralTransactionData(referralTransaction)
      } catch (e) {
        console.error(e)
      }
    })

    const fetchReferralList = flow(function* (screenId: string) {
      self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
      try {
        self.isLoading = true
        const { msg } = yield Api.getReferralList()
        console.log(msg, 'message')
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        self.isLoading = false
        const { referralList } = msg
        console.log(referralList, 'referralList')
        updateReferralListData(referralList)
      } catch (e) {
        console.log(e, 'expected')
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getWalletTransactionFailed',
        })
      }
    })

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      fetchReferralCode,
      fetchReferralTransaction,
      fetchReferralList,
      updateLoader,
      clearRequests,
      removeRequest,
    }

  })

export default Referral
