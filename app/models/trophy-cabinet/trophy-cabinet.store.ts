import { StoreRef } from '@models'
import { Api } from '@services'
import { Logger, formatDate, DATE_FORMAT } from '@utils'
import { withRootStore } from '../../models/extensions/with-root-store'
import { flow, types } from 'mobx-state-tree'

const awardsAndTrophiesActions = (self: any) => ({
  fetchAwardsAvailable: flow(function *(userId: number) {
    try {
      const payload = { user_id: userId }
      const apiResp = yield Api.getAwardsAvailable(payload)
      const { isTrophyAvailable, hasArrangedTrophies, hasUnarrangedTrophies } = apiResp.msg

      self.isTrophyAvailable = isTrophyAvailable
      self.hasArrangedTrophies = hasArrangedTrophies
      self.hasUnarrangedTrophies = hasUnarrangedTrophies

      return apiResp.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchTournamentDetails: flow(function *(trophyId: number) {
    try {
      const payload = { trophy_id: trophyId }
      const apiResp = yield Api.getAwardDetails(payload)

      if (apiResp?.msg) {
        self.tournamentDetails = apiResp.msg
        return self.tournamentDetails
      }
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchAllTrophies: flow(function *() {
    try {
      const apiResp = yield Api.getAllTrophies()
      self.allTrophies = Object.assign({}, apiResp.msg)
    } catch (error) {
      Logger.log(error)
    }
  }),

  fetchUserCabinet: flow(function *() {
    try {
      const response = yield Api.getUserCabinetArrangement()
      self.userCabinet = response.msg
    } catch (error) {
      self.rootStore.onApiError({ error, defaultError: 'getCoinSummaryBBListFailed', sentryLogText: 'fetchCoinsEnquiryFiltersList' })
    }
  }),

  fetchOtherUserCabinet: flow(function *(userId?: number) {
    try {
      const payload = { userid: userId }
      const response = yield Api.getOtherUserCabinetArrangement(payload)
      self.userCabinet = response.msg
    } catch (error) {
      Logger.log(error)
    }
  }),

  postUserCabinetArrangement: flow(function *(payload: any) {
    try {
      yield Api.postUserCabinetArrangement(payload)
    } catch (error) {
      Logger.log(error)
    }
  }),

  updateCabinetAtIndex: (index, trophy) => {
    self.userCabinet.arranged_trophies[index] = trophy
  },

  removeFromCarousel: (trophyId) => {
    self.userCabinet.unarranged_trophies = self.userCabinet.unarranged_trophies.filter(
      (trophy) => trophy.trophy_id !== trophyId
    )
  },

  fetchPlayerTrophyList: flow(function *(userId: number) {
    try {
      const payload = { userid: userId }
      const apiResp = yield Api.getPlayerTrophyList(payload)

      return apiResp.msg?.playerTrophyList || []
    } catch (error) {
      Logger.error(`AwardsAndTrophiesModel:fetchPlayerTrophyList: ${error}`, error)
    }
  }),

  fetchTourneyDetailsTrophyIcon: flow(function *(tournamentId: number) {
    try {
      const payload = { tournament_ids: [tournamentId] }
      const apiResp = yield Api.getTourneyDetailsTrophyIcon(payload)

      return apiResp.msg?.trophyIcon || null
    } catch (error) {
      Logger.error(`AwardsAndTrophiesModel:fetchTourneyDetailsTrophyIcon: ${error}`, error)
    }
  }),

  updateVideoSeenCount: (): void => {
    self.videoSeenCount = self.videoSeenCount + 1
  },

  setIsTrophyVideoVisible: (flag: boolean): void => {
    self.isTrophyVideoVisible = flag
  },

  setIsIngressModalVisible: (flag: boolean): void => {
    self.isIngressModalVisible = flag
  },

  resetStore: (): void => {
    self.videoSeenCount = 0
  },

  setShouldShowShareModal: (value: boolean): void => {
    self.showShareModal = value
  },

  setLastAddedSession: () => {
    self.lastAddedSession = self.rootStore.AppStateStore.appSessionCount
  }

})

const trophyCabinetViews = (self) => ({
  get isTournamentsDataAvailable(): boolean {
    return Boolean(self.rootStore.AppStateStore.tournamentAwardDetails?.length)
  },

  get shouldShowVideoPopUp(): boolean {
    return (self.rootStore.AppStaticConfigStore?.trophyCabinetConfig?.enabled && (self.videoSeenCount < self.rootStore.AppStaticConfigStore?.trophyCabinetConfig?.maxSeenVideoCount))
  },

  get shouldShowIngressModal(): boolean {
    return ( self.isTournamentsDataAvailable && self.rootStore.AppStaticConfigStore?.trophyCabinetConfig?.enabled &&
      !self.shouldShowVideoPopUp &&
      self.lastAddedSession !== undefined &&
      self.rootStore.AppStateStore?.appSessionCount > self.lastAddedSession &&
      self.rootStore.AppStateStore?.homeScreenFocused )
  }
})

export const AwardsAndTrophiesModel = types
  .model('TrophyCabinetStore', {
    videoSeenCount: types.optional(types.number, 0),
    lastAddedSession: types.optional(types.number, 0)
  })
  .extend(withRootStore)
  .actions(awardsAndTrophiesActions)
  .views(trophyCabinetViews)
  .volatile(() => ({
    showShareModal: false,
    isTrophyAvailable: false,
    hasArrangedTrophies: false,
    hasUnarrangedTrophies: false,
    isTrophyVideoVisible: false,
    isIngressModalVisible: false,
    tournamentDetails: {
      rank: null,
      numberOfParticipants: 0,
      winnings: 0,
      tournamentName: 'N/A',
      tournamentStartDate: 'N/A'
    },
    allTrophies: {
      marquee: [],
      featured: []
    },
    userCabinet: {
      arrangedTrophies: [{}, {}, {}, {}, {}, {}, {}, {}, {}],
      unArrangedTrophies: []
    }
  }))
