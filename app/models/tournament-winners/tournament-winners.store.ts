import { StoreRef } from '@models'
import { Api } from '@services'
import { Logger, DATE_FORMAT, formatDate } from '@utils'
import { withRootStore } from '../../models/extensions/with-root-store'
import { flow, types } from 'mobx-state-tree'

const tournamentWinnersActions = (self: any) => ({
  fetchAllTournamentEvents: flow(function *(tournamentType: string) {
    try {
      const payload = {
        tournament_type: tournamentType
      }
      const apiResp = yield Api.getTournamentAllEvents(payload)
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchTournamentMarqueeWinners: flow(function *(tournamentType: string) {
    try {
      const payload = {
        tournament_type: tournamentType
      }
      const apiResp = yield Api.getTournamentMarqueeWinners(payload)
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchGoatTournamentMarqueeWinners: flow(function *() {
    try {
      const apiResp = yield Api.getGoatTournamentMarqueeWinners()
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchTournamentWinners: flow(function *(tournamentId: number) {
    try {
      const payload = {
        tournament_id: tournamentId,
        max_player_per_table: true
      }
      const apiResp = yield Api.getTournamentWinners(payload)
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  setModalVisibility: (value: boolean) => {
    self.showTournamentWinnersModal = value
  },

  setGoatModalVisibility: (value: boolean) => {
    self.showGoatTournamentWinnersModal = value
  },

  setWPTModalVisibility: (value: boolean) => {
    self.showWPTTournamentWinnersModal = value
  },

  shouldShowWinnerModal: () => {
    /**
     * This Function checks 3 things before setting modal visibility
     * 1. The current date should be less than what is defined in the config
     * 2. The current modal seen count should be less than what is defined in the config
     */

    // Check 1 and 2:
    const { maxShowCount, maxShowDate } = StoreRef.store.AppStaticConfigStore.tournamentWinnersConfig.winnerModalVisibilityConfig
    if (
      StoreRef.store.AppStateStore.winnerModalSeenCount < maxShowCount &&
      StoreRef.store.AppStateStore.winnerModalSeenDate <= maxShowDate
    ) {
      StoreRef.store.AppStateStore.setWinnerModalSeenCount(StoreRef.store.AppStateStore.winnerModalSeenCount + 1)
      StoreRef.store.AppStateStore.setWinnerModalSeenDate(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      self.showTournamentWinnersModal = true
      return
    }
    self.showTournamentWinnersModal = false
  },

  shouldShowGoatWinnerModal: () => {
    /**
     * This Function checks 3 things before setting modal visibility
     * 1. The current date should be less than what is defined in the config
     * 2. The current modal seen count should be less than what is defined in the config
     */

    // Check 1 and 2:
    const { maxShowCount, maxShowDate } = StoreRef.store.AppStaticConfigStore.goatTournamentWinnersConfig.goatWinnerModalVisibilityConfig
    if (
      StoreRef.store.AppStateStore.goatWinnerModalSeenCount < maxShowCount &&
      StoreRef.store.AppStateStore.goatWinnerModalSeenDate <= maxShowDate
    ) {
      StoreRef.store.AppStateStore.setGoatWinnerModalSeenCount(StoreRef.store.AppStateStore.goatWinnerModalSeenCount + 1)
      StoreRef.store.AppStateStore.setGoatWinnerModalSeenDate(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      self.showGoatTournamentWinnersModal = true
      return
    }
    self.showGoatTournamentWinnersModal = false
  },

  shouldShowWPTWinnerModal: () => {
    /**
     * This Function checks 3 things before setting modal visibility
     * 1. The current date should be less than what is defined in the config
     * 2. The current modal seen count should be less than what is defined in the config
     */
    const fsUserData = StoreRef.store.AppStateStore.fsUserData
    const seenCount = fsUserData?.wptWinnerModalSeenCount ?? 0

    // Check 1 and 2:
    const { maxShowCount, maxShowDate } = StoreRef.store.AppStaticConfigStore.wptTournamentWinnersConfig.wptWinnerModalVisibilityConfig
    if (
      seenCount < maxShowCount &&
      StoreRef.store.AppStateStore.wptWinnerModalSeenDate <= maxShowDate
    ) {
      StoreRef.store.AppStateStore.updateUserFireStoreData({ wptWinnerModalSeenCount: seenCount + 1 })
      StoreRef.store.AppStateStore.setWPTWinnerModalSeenDate(formatDate(new Date(), DATE_FORMAT.YYYY_MM_DD))
      self.showWPTTournamentWinnersModal = true
      return
    }
    self.showWPTTournamentWinnersModal = false
  }

})

export const TournamentWinnersModel = types
  .model('TournamentWinnersStore')
  .extend(withRootStore)
  .actions(tournamentWinnersActions)
  .volatile(() => ({
    showTournamentWinnersModal: false,
    showGoatTournamentWinnersModal: false,
    showWPTTournamentWinnersModal: false
  }))
