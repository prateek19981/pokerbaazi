import { types, flow } from 'mobx-state-tree'

import Achievement from './my-rewards/achievement'
import Bonus from './my-rewards/bonus'
import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum } from '../constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

export const MyRewardsModel = types
  .model('MyRewardsModel')
  .extend(withRootStore)
  .volatile(() => ({
    rewardsStoreProducts: [],
    rewardsStoreCategories: [],
    rewardStoreStates: [{
      label: '',
      value: 0
    }],
    rewardsHistoryCategories: [],
    rewardsHistoryTransactions: [],
    statusBenifitData: {},
    totalRecords: {
      totalStoreProducts: 0,
      totalHistoryTransactions: 0
    },
    offset: {
      storeProducts: 0,
      historyTransactions: 0
    },
    isLoading: false,
    successModalMessage: ''
  }))
  .actions((self) => ({
    openSuccessModal: (message) => {
      self.successModalMessage = message
    },
  }))
  .actions((self) => ({
    fetchRewardsStoreProducts: flow(function*(screenId: string, filter: string, offset: number) {
      try {
        if (offset === 0) {
          self.offset['storeProducts'] = offset
        } else {
          self.offset['storeProducts'] = self.offset['storeProducts'] + offset
        }
        const params = [
          { key: 'category_id', value: filter },
          { key: 'offset', value: self.offset['storeProducts'] },
          { key: 'limit', value: 10 },
        ]
        const resp = yield Api.getMyRewardsStoreProducts(params)
        self.rewardsStoreProducts = resp.msg.productsList
        self.totalRecords['totalStoreProducts'] = resp.msg.totalRecords
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Fetch rewards store products: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsStoreCategories: flow(function*(screenId: string) {
      try {
        const resp = yield Api.getMyRewardsStoreCategories()
        self.rewardsStoreCategories = resp.msg.categoriesList
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Fetch rewards store categories: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsStoreAddressModalStates: flow(function*(screenId: string, params) {
      try {
        const params = [
          { key: 'type', value: 'allowed' }
        ]
        const resp = yield Api.getMyRewardsStoreAddressModalStates(params)
        self.rewardStoreStates = resp.msg.statesList
      } catch (err) {
        console.log("Error", err)
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Fetch rewards store states: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    postRewardClaimDetails: flow(function*(screenId: string, payload: object) {
      try {
        self.isLoading = true
        const resp = yield Api.postRewardClaimDetails(payload)
        const response = resp.msg
        if (response.txnType === 'commission_balance') {
          self.openSuccessModal('The amount has been successfully credited in your balance')
        } else if (response.txnType === 'ticket_cackback') {
          self.openSuccessModal('The ticket has been successfully credited in your my tickets section.')
        } else if (response.txnType === 'reward_store_claim_transaction') {
          self.openSuccessModal('Our team will get in touch with you to confirm order details.')
        }
        self.isLoading = false
      } catch (err) {
        self.isLoading = false
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Fetch rewards store categories: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsStatusBenifitData: flow(function*(screenId: string, params: any) {
      try {
        const resp = yield Api.getMyRewardStatusBenifitData(params)
        self.statusBenifitData = resp.msg
      }
      catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getStatusBenifitDataFailed',
        }
        Sentry.log(`Fetch rewards status benifit data: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsHistoryTransactions: flow(function*(screenId: string, filter: string, offset: number) {
      try {
        if (offset === 0) {
          self.offset['historyTransactions'] = offset
        } else {
          self.offset['historyTransactions'] = self.offset['historyTransactions'] + offset
        }
        const params = [
          { key: 'category_id', value: filter },
          { key: 'offset', value: self.offset['historyTransactions'] },
          { key: 'limit', value: 10 },
        ]
        const resp = yield Api.getMyRewardsHistoryTransacations(params)
        self.rewardsHistoryTransactions = resp.msg.transactionsList
        self.totalRecords['totalHistoryTransactions'] = resp.msg.totalRecords
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getHistoryDetailsFailed',
        }
        Sentry.log(`Fetch rewards history transactions: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsHistoryCategories: flow(function*(screenId: string) {
      try {
        const resp = yield Api.getMyRewardsHistoryCategories()
        self.rewardsHistoryCategories = resp.msg.categoriesList
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.getHistoryDetailsFailed',
        }
        Sentry.log(`Fetch rewards history categories: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),
  }))
