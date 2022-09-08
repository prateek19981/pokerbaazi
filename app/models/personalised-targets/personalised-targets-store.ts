import { Api } from "@services"
import { flow, types } from "mobx-state-tree"
import { withRootStore } from "../extensions/with-root-store"

export const PersonalisedTargetModel = types
  .model('PersonalisedTargetModel')
  .extend(withRootStore)
  .volatile(() => ({
    isNextActiveTargetModalSeen: false,
    claimDetails: [],
    isLoadingClaimDetails: false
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
  }))
