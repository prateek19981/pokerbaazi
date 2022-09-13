import { Api } from "@services"
import { flow, types } from "mobx-state-tree"
import { withRootStore } from "../extensions/with-root-store"

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetModel')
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
  }))
  .actions((self) => ({
    fetchClaimDetails: flow (function* (targetId: number) {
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
        self.rootStore.showApiError({
          error,
          defaultError: 'userClaimDetailsFailed',
          sentryLogText: 'fetchClaimDetails',
        })
      }
    }),
    fetchUserTargetSummary: flow(function* () {
      try{
        const apiResp = yield Api.getUserTargetSummary()
        const {
          activeTargets = [], 
          hasExpiredTargets = false, 
          totalWinningAmount = 0,
          totalTicketsAmount = 0,
          totalRccAmount = 0,
          totalRcbAmount = 0,
          totalCashAmount = 0,
        } = apiResp?.msg
        self.activeTargets = activeTargets
        self.hasExpiredTargets = hasExpiredTargets
        self.totalWinningAmount = totalWinningAmount
        self.totalTicketsAmount = totalTicketsAmount 
        self.totalRccAmount = totalRccAmount
        self.totalRcbAmount = totalRcbAmount
        self.totalCashAmount = totalCashAmount
        return apiResp?.msg
      }
      catch (error) {
        self.rootStore.showApiError({
          error,
          defaultError: 'fetchUserTargetSummaryFailed',
          sentryLogText: 'fetchUserTargetSummary',
        })
      }
    })
  }))
