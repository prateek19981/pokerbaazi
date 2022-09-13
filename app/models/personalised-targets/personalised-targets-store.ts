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
    isLoadingUserTargetSumary: true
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
    })
  }))
