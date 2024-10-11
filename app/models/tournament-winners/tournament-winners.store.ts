import { StoreRef } from '@models'
import { Api } from '@services'
import { Logger, DATE_FORMAT, formatDate } from '@utils'
import { withRootStore } from '../../models/extensions/with-root-store'
import { flow, types } from 'mobx-state-tree'

const tournamentWinnersActions = (self: any) => ({
  fetchAllTournamentEvents: flow(function *() {
    try {
      const apiResp = yield Api.getTournamentAllEvents()
      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchTournamentMarqueeWinners: flow(function *() {
    try {
      const apiResp = yield Api.getTournamentMarqueeWinners()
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
  }

})

export const TournamentWinnersModel = types
  .model('TournamentWinnersStore')
  .extend(withRootStore)
  .actions(tournamentWinnersActions)
  .volatile(() => ({
    showTournamentWinnersModal: false,
    showGoatTournamentWinnersModal: false,
  }))
