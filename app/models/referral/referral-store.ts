import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'
import moment from 'moment'

const ReferralCodeTypes = types
  .model('ReferralCodeTypes', {
    referralCode: types.string,
    friendsInvited: types.number,
    invitationsLeft: types.number,
    bonusLeft: types.number,
    bonusEarned: types.number,
    bonusBreakup: types.frozen({}),
    rafStatus: types.string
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

export const ReferralModel = types
  .model('Referral', {
  }).extend(withRootStore)
  // .views((self) => ({}))
  .props({
    showHowItWorksSection: true
  })
  .volatile(() => ({
    /** @param referralCode: {ReferralCodeTypes} */
    referralCode: {},
    /** @param referralTransaction: {ReferralTransactionTypes} */
    referralTransaction: [],
    /** @param referralList: {ReferralListTypes} */
    referralList: [],
  }))
  .actions((self) => {
    const updateReferralCodeData = (data) => {
      self.referralCode = data
    }

    const updateReferralTransactionData = (data) => {
      self.referralTransaction = data
    }

    const updateReferralListData = (data) => {
      self.referralList = data
    }

    const fetchReferralCode = flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getReferralCode()
        const { referralCodeData } = msg
        updateReferralCodeData(referralCodeData)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.referralTransaction',
        }
        Sentry.log(`Fetch referral code error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const fetchReferralTransaction = flow(function* (screenId: string, tranxPeriod?: string) {
      const params = [
        { key: 'txn_period', value: tranxPeriod },
      ]
      try {
        const { msg } = yield Api.getReferralTransactions(params)
        const { referralTransaction } = msg
        updateReferralTransactionData(referralTransaction)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.referralTransaction',
        }
        Sentry.log(`Fetch referral transaction error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const filterFriendReferralList = (filterCriteria) => {
      if (filterCriteria === 'expired') {
        self.referralList = self.referralList.filter(item => {
          const currentDate = moment(new Date()).utc(true)
          const _registrationDate = moment(new Date(item.registrationDate))
          return currentDate.diff(_registrationDate, 'days') > 90
        })
      } else if (filterCriteria === 'highToLow') {
        self.referralList = self.referralList.sort((a, b) => a.totalBonusEarned - b.totalBonusEarned)
      } else if (filterCriteria === 'lowToHigh') {
        self.referralList = self.referralList.sort((a, b) => b.totalBonusEarned - a.totalBonusEarned)
      }

    }

    const fetchReferralList = flow(function* (screenId: string, filterCriteria?: string) {
      try {
        const params = [
          { key: 'sort_by', value: filterCriteria },
        ]
        const { msg } = yield Api.getReferralList(params)
        const { referralList } = msg
        updateReferralListData(referralList)
      } catch (e) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.referralTransaction',
        }
        Sentry.log(`Fetch referral list error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const hideHowItWorksSection = () => {
      self.showHowItWorksSection = false
    }

    return {
      fetchReferralCode,
      fetchReferralTransaction,
      fetchReferralList,
      hideHowItWorksSection,
      filterFriendReferralList
    }

  })

export type LeaderboardStoreType = typeof ReferralModel.Type;
