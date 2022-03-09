import { flow, types } from 'mobx-state-tree'

import { FRIENDS_INITIAL_PAGE_NUM, FRIENDS_INVITED_LIMIT, TRANS_INITIAL_PAGE_NUM, TRANSACTION_LIMIT } from '@constants'
import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'
import { getDateDifference, getDateInUTC, TIME_HANDS } from '@utils'

const ReferralCodeTypes = types.model('ReferralCodeTypes', {
  referralCode: types.string,
  friendsInvited: types.number,
  invitationsLeft: types.number,
  bonusLeft: types.number,
  bonusEarned: types.number,
  bonusBreakup: types.frozen({}),
  rafStatus: types.string,
})

const ReferralListTypes = types.model('ReferralListTypes', {
  referralName: types.string,
  totalMoneyEarned: types.number,
  fTD: types.number,
  kycStatus: types.string,
  totalDeposit: types.number,
})

const ReferralTransactionTypes = types.model('ReferralTransactionTypes', {
  referralName: types.string,
  bonusType: types.string,
  bonusAmount: types.number,
  date: types.string,
})

const FriendsSelectedFilterTypes = types.model('FriendsSelectedFilterTypes', {
  label: types.string,
  key: types.string,
})

const TransactionSelectedFilterTypes = types.model('TransactionSelectedFilterTypes', {
  label: types.string,
  key: types.string,
})

export const ReferralModel = types
  .model('Referral', {})
  .extend(withRootStore)
  // .views((self) => ({}))
  .props({
    showHowItWorksSection: true,
  })
  .volatile(() => ({
    /** @param referralCode: {ReferralCodeTypes} */
    referralCode: {},
    /** @param referralTransaction: {ReferralTransactionTypes} */
    referralTransaction: [],
    /** @param referralList: {ReferralListTypes} */
    referralList: [],
    shareTextInHindi: false,
    totalRecords: 0,
    /** @param friendsSelectedFilter: {FriendsSelectedFilterTypes} */
    friendsSelectedFilter: {},
    /** @param transactionSelectedFilter: {TransactionSelectedFilterTypes} */
    transactionSelectedFilter: {},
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

    const updateShareTextInHindi = (value) => {
      self.shareTextInHindi = value
    }

    const updateTotalRecords = (value) => {
      self.totalRecords = value
    }

    const updateFriendsSelectedFilter = (value) => {
      self.friendsSelectedFilter = value
    }

    const updateTransactionSelectedFilter = (value) => {
      self.transactionSelectedFilter = value
    }

    const fetchReferralCode = flow(function* (screenId: string) {
      try {
        const { msg } = yield Api.getReferralCode()
        const { referralCodeData } = msg
        updateReferralCodeData(referralCodeData)
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getReferralCodeFailed', sentryLogText: 'getReferralCode' })
      }
    })

    const fetchReferralTransaction = flow(function*(screenId: string, tranxPeriod?: string, pageNum?: number) {
      const params = [
        { key: 'txn_period', value: tranxPeriod },
        { key: 'limit', value: TRANSACTION_LIMIT },
        { key: 'offset', value: pageNum },
      ]
      try {
        const { msg } = yield Api.getReferralTransactions(params)
        const { referralTransaction, totalRecords } = msg
        let updatedReferralList
        if (pageNum === TRANS_INITIAL_PAGE_NUM) {
          updatedReferralList = referralTransaction
        } else {
          updatedReferralList = [...self.referralTransaction, ...referralTransaction]
        }
        updateReferralTransactionData(updatedReferralList)
        updateTotalRecords(totalRecords)
      } catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'getReferralTransactionFailed',
          sentryLogText: 'getReferralTransactions',
        })
      }
    })

    const filterFriendReferralList = (filterCriteria) => {
      if (filterCriteria === 'expired') {
        self.referralList = self.referralList.filter(item => {
          const currentDate = getDateInUTC(new Date(), true)
          const _registrationDate = getDateInUTC(new Date(item.registrationDate))
          return getDateDifference( currentDate, _registrationDate, TIME_HANDS.DAYS ) > 90
        })
      } else if (filterCriteria === 'highToLow') {
        self.referralList = self.referralList.sort((a, b) => a.totalBonusEarned - b.totalBonusEarned)
      } else if (filterCriteria === 'lowToHigh') {
        self.referralList = self.referralList.sort((a, b) => b.totalBonusEarned - a.totalBonusEarned)
      }
    }

    const fetchReferralList = flow(function*(screenId: string, filterCriteria?: string, pageNum?: number) {
      try {
        const params = []
        if (filterCriteria) {
          params.push({ key: 'sort_by', value: filterCriteria })
        }
        params.push({ key: 'limit', value: FRIENDS_INVITED_LIMIT })
        params.push({ key: 'offset', value: pageNum })

        const { msg } = yield Api.getReferralList(params)
        const { referralList, totalRecords } = msg

        let updatedReferralList
        if (pageNum === FRIENDS_INITIAL_PAGE_NUM) {
          updatedReferralList = referralList
        } else {
          updatedReferralList = [...self.referralList, ...referralList]
        }

        updateReferralListData(updatedReferralList)
        updateTotalRecords(totalRecords)
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'getReferralListFailed', sentryLogText: 'getReferralList' })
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
      filterFriendReferralList,
      updateShareTextInHindi,
      updateReferralTransactionData,
      updateReferralListData,
      updateTotalRecords,
      updateFriendsSelectedFilter,
      updateTransactionSelectedFilter,
    }
  })

export type LeaderboardStoreType = typeof ReferralModel.Type;
