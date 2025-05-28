import { Api } from '@services'
import { flow, types } from 'mobx-state-tree'

import { HOME_SECTIONS } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

export const OfcRewardsModel = types
  .model('OfcRewards')
  .extend(withRootStore)
  .props({
    rewardInfoCount: 2,
    infoToolTipCount: 0
  })
  .volatile(() => ({
    showInfoVideoModal: false,
    showShortOnCoinsModal: false,
    showEligibleRewardModal: false,
    offset: 0,
    showLoader: false,
    redeemPopupSlabValue: -1,
    selectedRedeemCategory: '',
    selectedPromotionData: {
      coinBalance: 0,
      ofcRewardEndsAt: '',
      userSelectedStake: '',
      slabsList: [
        {
          slabNo: 0,
          slabEnd: 0,
          slabStart: 0,
          cashbackPercent: 0,
          status: '',
          hProgressPercentage: 0,
          vProgressPercentage: 0
        }
      ],
      vInitialProgress: 0,
      categoriesList: [],
      eligibleBlindsList: []
    },
    autoClaimOfc: [],
    firstMount: true,
    latestApiCallTime: 0,
    nextAutoClaimDate: '',
    coinsProgressiveData: [],
    fetchCoinsProgressiveData: false,
    activeCategories: null
  }))
  .actions((self) => ({
    setRedeemPopupSlabValue: (value) => {
      self.redeemPopupSlabValue = value
    },
    updatePromotionData: (value) => {
      self.selectedPromotionData = value
    },
    updateSelectedRedeemCategory: (value) => {
      self.selectedRedeemCategory = value
    },
    updateLoaderValue: (value) => {
      self.showLoader = value
    },
    updateShortOnCoinsModal: (value) => {
      self.showShortOnCoinsModal = value
    },
    updateRewardInfoCount: () => {
      if (self.rewardInfoCount > 0)
        self.rewardInfoCount = self.rewardInfoCount - 1
    },
    updateInfoToolTipCount: (count) => {
      self.infoToolTipCount = count
    },
    updateEligibleRewardModal: (value) => {
      self.showEligibleRewardModal = value
    },
    updateAutoClaimOfcData: (value) => {
      self.autoClaimOfc = value
    },
    clearRewardData: () => {
      self.showShortOnCoinsModal = false
      self.firstMount = true
      self.coinsProgressiveData = []
      self.infoToolTipCount = 0
    },
    updateInfoVideoModal: (value) => {
      self.showInfoVideoModal = value
    }
  }))
  .actions((self) => ({
    fetchAllPromotions: flow(function *() {
      try {
        return yield Api.getOfcRewardsPromotions()
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getOfcRewardsPromotions' })
        return { error: true }
      }
    }),
    fetchPromotionsDetail: flow(function *(category: string) {
      try {
        const curTime = Date.now()
        self.latestApiCallTime = curTime

        if (curTime !== self.latestApiCallTime) {
          return
        }
        const result = yield Api.getOfcRewardsPromotionsDetail({ category })
        if (result?.msg) self.activeCategories = result.msg.activeCategories
        return result
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getOfcRewardsPromotionsDetail' })
        return { error: true }
      }
    }),
    fetchActiveCategories: flow(function *(category: string) {
      try {

        const result = yield Api.getOfcRewardsPromotionsDetail({ category })
        self.activeCategories = result?.msg?.activeCategories || self.activeCategories
        return self.activeCategories

      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getWalletTransactionFailed', sentryLogText: 'getOfcRewardsPromotionsDetail' })
        return { error: true }
      }
    }),
    resetInfoToolTipCount: flow(function *() {
      self.infoToolTipCount = 0
      yield self.rootStore.AppStateStore.updateUserFireStoreData({ ofcRewardViewCount: 0 })
    }),
    /**
     *  Claim OFC rewards
     */
    claimOfcRewards: flow(function *(claimCategory: string) {
      try {
        yield Api.postClaimOfcRewards({ category: claimCategory })
        return true
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'updateProfileDetailsFailed', sentryLogText: 'claimOfcRewards' })
        return false
      }
    }),
    getOfcRewardCoinsGenerated: flow(function *(category, offset = 0) {
      try {
        if (offset) {
          self.offset = self.offset + offset
        } else {
          self.offset = offset
        }
        const payload = { offset: self.offset, limit: 20, category }
        const resData = yield Api.getOfcRewardCoinsGenerated(payload)
        return { data: resData.msg?.list, totalRecords: resData?.msg?.total_records }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOfcRewardCoinsGeneratedFailed', sentryLogText: 'getOfcRewardCoinsGenerated' })
        return {}
      }
    }),

    getOfcRewardCashback: flow(function *(offset = 0) {
      try {
        if (offset) {
          self.offset = self.offset + offset
        } else {
          self.offset = offset
        }
        const payload = { offset: self.offset, limit: 20 }
        const resData = yield Api.getOfcRewardCashback(payload)
        return { data: resData.msg?.list, totalRecords: resData?.msg?.total_records }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOfcRewardCashbackFailed', sentryLogText: 'getOfcRewardCashback' })
        return {}
      }
    }),

    getOfcPromotionNudges: flow(function *() {

      try {
        const { fullHomeConfig } = self.rootStore.AppStaticConfigStore
        const homeSections = fullHomeConfig?.homeConfig?.sections
        self.fetchCoinsProgressiveData = homeSections.findIndex(section => section.key === HOME_SECTIONS.OFC_MISSIONS) !== -1
        const fetchAutoClaimData = self.firstMount || new Date(self.nextAutoClaimDate) < new Date()
        const modalSeenData = self.rootStore.AppStateStore.modalSeenStatus
        if (self.firstMount) {
          self.firstMount = false
        }
        if (self.fetchCoinsProgressiveData || fetchAutoClaimData) {
          const payload = { coins_progressive_data: self.fetchCoinsProgressiveData, auto_claim_data: fetchAutoClaimData }
          const resData = yield Api.getOfcPromotionNudges(payload)
          self.nextAutoClaimDate = resData?.msg?.nextAutoClaimDate
          const autoClaimApiResponse = resData?.msg?.autoClaimList
          const updatedOfcModalSeenData = {
            ...modalSeenData,
            ofcDate: autoClaimApiResponse[0]?.date
          }

          if (autoClaimApiResponse[0]?.amount && (!modalSeenData?.ofcDate || modalSeenData?.ofcDate < autoClaimApiResponse[0]?.date)) {
            self.updateAutoClaimOfcData(autoClaimApiResponse)
            self.rootStore.AppStateStore.setOfcModalSeenData(updatedOfcModalSeenData)

          } else {
            self.updateAutoClaimOfcData([])
          }

          self.coinsProgressiveData = resData?.msg?.coinsProgressiveData
        }
      } catch (error) {
        self.rootStore.onApiError({ error, defaultError: 'getOfcRewardPromotionNudgesFailed', sentryLogText: 'getOfcRewardCashback' })
      }
    })
  }))
