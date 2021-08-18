import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SNACKBAR_STATUS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'
import { isEmpty } from '@utils'
import { getDeepClone } from '../../utils/helper'
import moment from 'moment'

export const MyRewardsModel = types
  .model('MyRewardsModel')
  .extend(withRootStore)
  .volatile(() => ({
    rewardsStoreProducts: [],
    rewardsStoreCategories: [],
    rewardStoreStates: [{
      label: '',
      value: 2
    }],
    rewardsHistoryCategories: [],
    rewardsHistoryTransactions: [],
    statusBenefitData: {},
    rewardDiamondBalance: 0,
    totalRecords: {
      totalStoreProducts: 0,
      totalHistoryTransactions: 0
    },
    offset: {
      storeProducts: 0,
      historyTransactions: 0
    },
    isLoading: false,
    successModalMessage: {},
    exclusiveProducts: {},
    isDialogOpen: {},
    rewardAddressList: [],
    defaultAddress: {},
    defaultOrAnyAvailableAddress: {},
    otherAddresses: [],
    allAddresses: [],
    isRemoveLoader: false,
    powerUpData: {},
    isUserEligible: true,
    powerUpModalState: false,
    powerUpClaimedCount: 0,
    powerUpExpiry: moment(),
    isStatusBenefitVisited: false,
    isStoreVisited: false,
    isHistoryVisited: false,
  }))
  .actions((self) => ({
    openSuccessModal: (screenId: string, message: string) => {
      self.successModalMessage = { ...self.successModalMessage, [screenId]: message }
    },

    getAddress: (addressList) => {
      self.defaultAddress = {}
      self.defaultOrAnyAvailableAddress = {}
      self.otherAddresses = []
      addressList.forEach((item) => {
        if (item.isDefault === 1) {
          self.defaultAddress = item
          self.defaultOrAnyAvailableAddress = item
        } else {
          self.otherAddresses.push(item)
        }
      })
      if (isEmpty(self.defaultAddress)) {
        self.defaultOrAnyAvailableAddress = self.otherAddresses[0] || {}
        self.otherAddresses.splice(0, 1)
      }
      self.allAddresses = [self.defaultOrAnyAvailableAddress, ...self.otherAddresses].filter(value => Object.keys(value).length !== 0)
    },

    toggleDialog: (screenId: string, status = false): void => {
      self.isDialogOpen = { ...self.isDialogOpen, [screenId]: status }
    },

  }))
  .actions((self) => ({
    fetchRewardsStatusBenefitData: flow(function*(screenId: string, pullRefresh: boolean) {
      if (!self.isStatusBenefitVisited || pullRefresh) {
        try {
          const resp = yield Api.getMyRewardStatusBenefitData()
          const data = getDeepClone(resp.msg.response)
          self.statusBenefitData = data
          const { diamondBalance, powerUps } = data.data
          self.rewardDiamondBalance = diamondBalance
          self.isUserEligible = true
          self.powerUpClaimedCount = powerUps?.powerUpUsed
          self.powerUpExpiry = powerUps?.lastPowerUpEndTime
          self.isStatusBenefitVisited = true
        }
        catch (error) {
          Sentry.log(`Fetch rewards status benefits data: ${error}`)
          if (error.code === 422137) {
            self.isUserEligible = false
          }
          else {
            const snackbarData = {
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.getStatusBenefitsDataFailed',
            }
            self.rootStore.ToasterStore.showSnackbar(snackbarData)
          }
        }
      }
    }),

    postActivatePowerUp: flow(function*(screenId: string) {
      try {
        const resp = yield Api.postActivatePowerUps()
        self.powerUpData = resp.msg
        // console.log(" resp.msg ===========> ", resp.msg)
        self.powerUpClaimedCount = self.powerUpClaimedCount > 0 ? self.powerUpClaimedCount - 1 : 0
        self.powerUpExpiry = resp?.msg?.data?.powerUpEndTime
      }
      catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.activatePowerUpFailed',
        }
        Sentry.log(`Activate Powerups: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    updatePowerUpModalState: flow(function*(state: boolean) {
      self.powerUpModalState = state
    }),

    clearVisitedScreenState: flow(function*() {
      self.isStatusBenefitVisited = false
      self.isStoreVisited = false
      self.isHistoryVisited = false
    }),

    fetchRewardsExclusiveProductData: flow(function*(screenId: string, pullRefresh: boolean) {
      if (!self.isStatusBenefitVisited || pullRefresh) {
        try {
          const resp = yield Api.getMyRewardsExclusiveProducts()
          const data = getDeepClone(resp.msg.response)
          self.exclusiveProducts = data
          self.isUserEligible = true
        }
        catch (error) {
          Sentry.log(`Fetch rewards exclusive product data: ${error}`)
          if (error.code === 422137) {
            self.isUserEligible = false
          }
          else {
            const snackbarData = {
              id: screenId,
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.getStatusBenefitsDataFailed',
            }
            self.rootStore.ToasterStore.showSnackbar(snackbarData)
          }
        }
      }
    }),

    updateRewardDiamondBalance: flow(function*(balance: number) {
      self.rewardDiamondBalance = balance
    }),

    clearStatusBenefitData: flow(function*() {
      self.statusBenefitData = {}
    }),

    fetchRewardsStoreCategories: flow(function*(screenId: string, pullRefresh: boolean) {
      if (!self.isStoreVisited || pullRefresh) {
        try {
          const resp = yield Api.getMyRewardsStoreCategories()
          self.rewardsStoreCategories = resp.msg.categoriesList
          self.isStoreVisited = true
        } catch (err) {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getStoreDetailsFailed',
          }
          Sentry.log(`Fetch rewards store categories: ${err}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    fetchRewardsStoreProducts: flow(function*(screenId: string, filter: string, offset: number, pullRefresh: boolean) {
      if (!self.isStoreVisited || pullRefresh) {
        try {
          if (offset === 0) {
            self.offset['storeProducts'] = offset
          } else {
            self.offset['storeProducts'] = self.offset['storeProducts'] + offset
          }
          const params = [
            { key: 'category_key', value: filter },
            { key: 'offset', value: self.offset['storeProducts'] },
            { key: 'limit', value: 10 },
          ]
          const resp = yield Api.getMyRewardsStoreProducts(params)
          self.rewardsStoreProducts = resp.msg.productsList
          self.totalRecords['totalStoreProducts'] = resp.msg.totalRecords
          self.isStoreVisited = true
        } catch (err) {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getStoreDetailsFailed',
          }
          Sentry.log(`Fetch rewards store products: ${err}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    postRewardClaimDetails: flow(function*(screenId: string, payload: object, callback: () => {}) {
      try {
        self.isLoading = true
        const resp = yield Api.postRewardClaimDetails(payload)
        const response = resp.msg
        self.rewardDiamondBalance = response.remainingDiamonds || 0
        if (response.txnType === 'commission_balance') {
          self.openSuccessModal(screenId, 'The amount has been successfully credited in your balance')
        } else if (response.txnType === 'ticket_cashback') {
          self.openSuccessModal(screenId, 'The ticket has been successfully credited in your my tickets section.')
        } else if (response.txnType === 'prizes_claimed') {
          self.toggleDialog(screenId, true)
          self.openSuccessModal(screenId, 'Please write to us at support@pokerbaazi.com in case of any queries.')
        }
        self.isLoading = false
      } catch (err) {
        self.toggleDialog(screenId, false)
        self.isLoading = false
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Post rewards claim details: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsAddressList: flow(function*(screenId: string) {
      try {
        const resp = yield Api.getMyRewardsAddressList()
        self.getAddress(resp.msg.list)
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.getStoreDetailsFailed',
        }
        Sentry.log(`Fetch rewards address list: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    resetAddress: (): void => {
      // self.defaultAddress = {}
      // self.otherAddresses = []
    },

    postRewardAddressAdd: flow(function*(screenId: string, payload: object, callback: () => {}) {
      try {
        const resp = yield Api.postMyRewardsAddressAdd(payload)
        callback()
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.failedToUpdateDetails',
        }
        Sentry.log(`Post rewards address details: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    postRewardAddressUpdate: flow(function*(screenId: string, payload: object, callback: () => {}) {
      try {
        const resp = yield Api.postMyRewardsAddressUpdate(payload)
        callback()
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.failedToUpdateDetails',
        }
        Sentry.log(`Post rewards address updates: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    postRewardAddressDelete: flow(function*(screenId: string, payload: object, callback: () => {}) {
      try {
        self.isRemoveLoader = true
        const resp = yield Api.postMyRewardsAddressDelete(payload)
        callback()
        self.isRemoveLoader = false
      } catch (err) {
        self.isRemoveLoader = false
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.failedToUpdateDetails',
        }
        Sentry.log(`Post rewards address removed: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsStoreAddressModalStates: flow(function*(screenId: string) {
      try {
        const params = [
          { key: 'type', value: 'allowed' }
        ]
        const resp = yield Api.getMyRewardsStoreAddressModalStates(params)
        self.rewardStoreStates = resp.msg.statesList
      } catch (err) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.failedToUpdateDetails',
        }
        Sentry.log(`Fetch rewards store states: ${err}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    }),

    fetchRewardsHistoryTransactions: flow(function*(screenId: string, filter: string, offset: number, pullRefresh: boolean) {
      if (!self.isHistoryVisited || pullRefresh) {
        try {
          if (offset === 0) {
            self.offset['historyTransactions'] = offset
          } else {
            self.offset['historyTransactions'] = self.offset['historyTransactions'] + offset
          }
          const params = [
            { key: 'txn_type', value: filter },
            { key: 'offset', value: self.offset['historyTransactions'] },
            { key: 'limit', value: 10 },
          ]
          const resp = yield Api.getMyRewardsHistoryTransactions(params)
          self.rewardsHistoryTransactions = resp.msg.transactionsList
          self.totalRecords['totalHistoryTransactions'] = resp.msg.totalRecords
          self.isHistoryVisited = true
        } catch (err) {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getHistoryDetailsFailed',
          }
          Sentry.log(`Fetch rewards history transactions: ${err}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),

    fetchRewardsHistoryCategories: flow(function*(screenId: string, pullRefresh: boolean) {
      if (!self.isHistoryVisited || pullRefresh) {
        try {
          const resp = yield Api.getMyRewardsHistoryCategories()
          self.rewardsHistoryCategories = resp.msg.categoriesList
          self.isHistoryVisited = true
        } catch (err) {
          const snackbarData = {
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.getHistoryDetailsFailed',
          }
          Sentry.log(`Fetch rewards history categories: ${err}`)
          self.rootStore.ToasterStore.showSnackbar(snackbarData)
        }
      }
    }),
  }))
