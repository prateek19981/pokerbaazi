import { SNACKBAR_STATUS } from "@constants"
import { Api } from "@services"
import { flow, types } from "mobx-state-tree"
import { withRootStore } from "../extensions/with-root-store"

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetStore')
  .extend(withRootStore)
  .volatile(() => ({
    isNextActiveTargetModalSeen: false,
    claimDetails: [],
    isLoadingClaimDetails: false,
    activeTargets: [],
    hasExpiredTargets: false,
    totalWinningAmount: 0,
    totalTicketsAmount: 0,
    totalRccAmount: 0,
    totalRcbAmount: 0,
    totalCashAmount: 0,
    isLoadingTargetDetails: false,
    targetDetails: {},
    milestoneDetails: [],
    isLoadingUserTargetSumary: true,
    expiredTargets: [],
    isTargetClaimModalVisible: false,
    milestoneClaimId: 0
  }))
  .actions((self) => ({
    fetchClaimDetails: flow(function* (targetId: number) {
      try {
        self.isLoadingClaimDetails = true
        const params: any = {
          target_id: targetId,
        }
        const data = yield Api.getClaimDetails(params)
        self.claimDetails = data.msg.claimsList
        self.isLoadingClaimDetails = false
        return data.msg
      } catch (error) {
        self.isLoadingClaimDetails = false
        const errCode = error?.code, errMessage = error?.message
        switch(errCode){
          case 422209: self.rootStore.ToasterStore.showSnackbar({
                        status: SNACKBAR_STATUS.ERROR,
                        error: error.message,
                      })
          default:
                    self.rootStore.showApiError({
                      error,
                      defaultError: 'userClaimDetailsFailed',
                      sentryLogText: 'fetchClaimDetails',
                    })
        }
      }
    }),
    fetchUserTargetSummary: flow(function* () {
      try {
        const apiResp = yield Api.getUserTargetSummary()
        const {
          activeTargets = [],
          hasExpiredTargets = false,
          totalWinningAmount = 0,
          totalTicketsAmount = 0,
          totalRccAmount = 0,
          totalRcbAmount = 0,
          totalCashAmount = 0,
        } = apiResp.msg
        self.activeTargets = activeTargets
        self.hasExpiredTargets = hasExpiredTargets
        self.totalWinningAmount = totalWinningAmount
        self.totalTicketsAmount = totalTicketsAmount
        self.totalRccAmount = totalRccAmount
        self.totalRcbAmount = totalRcbAmount
        self.totalCashAmount = totalCashAmount
        self.isLoadingUserTargetSumary = false
        return apiResp?.msg
      }
      catch (error) {
        self.isLoadingUserTargetSumary = false
        self.rootStore.showApiError({
          error,
          defaultError: 'fetchUserTargetSummaryFailed',
          sentryLogText: 'fetchUserTargetSummary',
        })
      }
    }),
    fetchTargetDetails: flow (function* (targetId: number) {
      try {
        self.isLoadingTargetDetails = true
        const params: any = {
          target_id: targetId,
        }

        const data = yield Api.getTargetDetails(params)
        self.milestoneDetails = data.msg.targetList
        const { targetName, fromDate, toDate, totalCoinsConsumed, totalCoinsEarned, isExpired, totalClaimsCount, totalClaimedPrizeAmount } = data.msg
        self.targetDetails = { targetName, fromDate, toDate, totalCoinsConsumed, totalCoinsEarned, isExpired, totalClaimsCount, totalClaimedPrizeAmount }
        self.isLoadingTargetDetails = false
        return data.msg
      } catch (error) {
        self.isLoadingTargetDetails = false
        self.targetDetails = {}
        self.milestoneDetails = []
        self.rootStore.showApiError({
          error,
          defaultError: 'userTargetDetailsFailed',
          sentryLogText: 'fetchTargetDetails',
        })
      }
    }),
    fetchExpiredTargets: flow(function* (limit: number, offset: number) {
      try {
        const params: any = {
          limit,
          offset
        }
        const data = yield Api.getExpiredTargets(params)
        self.expiredTargets = data.msg.expiredTargets
        return data.msg
      }
      catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'userExpiredTargetsFailed',
          sentryLogText: 'fetchExpiredTargets'
        })
      }
    }),
    setClaimModalVisible: flow(function* (status: boolean) {
      self.isTargetClaimModalVisible = status
    }),

    setMilestoneClaimId: flow(function* (milestoneId: number) {
      self.milestoneClaimId = milestoneId
    })
  }))
  .actions((self) => ({
    claimTargetMilestone: flow(function* (milestoneId: number, targetId: number) {
      try {
        const params: any = {
          target_id: targetId,
          milestone_id: milestoneId
        }
        const data = yield Api.postClaimTargetMilestone(params)
        self.isTargetClaimModalVisible = false
        self.milestoneClaimId = 0
        self.fetchTargetDetails(targetId)
        return data?.msg
      }
      catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'claimTargetMilestoneFailed',
          sentryLogText: 'claimTargetMilestone'
        })
      }
    }),
  }))
